const ALLOWED_ORIGINS = new Set([
  "https://www.firgiahmad.web.id",
  "https://firgiahmad.web.id",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:8000",
  "http://127.0.0.1:8000"
]);

function isAllowedOrigin(origin) {
  if (!origin) return false;
  if (ALLOWED_ORIGINS.has(origin)) return true;

  const extraOrigins = String(process.env.CV_TRANSLATE_ALLOWED_ORIGINS || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  if (extraOrigins.includes(origin)) return true;

  const vercelUrl = String(process.env.VERCEL_URL || "").trim();
  return Boolean(vercelUrl && origin === "https://" + vercelUrl);
}

function message(req, key) {
  const english = String(req.headers["x-cv-ui-language"] || "").toLowerCase() === "en";
  const messages = {
    method: ["Method tidak didukung.", "Method not allowed."],
    origin: ["Permintaan berasal dari domain yang tidak diizinkan.", "This request came from an unapproved website origin."],
    requestSize: ["Data terjemahan terlalu besar. Coba kurangi panjang CV.", "The translation request is too large. Please shorten your CV."],
    rateLimit: ["Terlalu banyak permintaan. Silakan tunggu sebentar sebelum mencoba lagi.", "Too many requests. Please wait a moment before trying again."],
    payload: ["Format data terjemahan tidak valid.", "The translation request format is invalid."],
    segment: ["Bagian CV yang dikirim tidak valid.", "A CV text segment is invalid."],
    segmentSize: ["Ada bagian CV yang terlalu panjang. Maksimal 1.800 karakter per bagian.", "A CV section is too long. Each section can contain up to 1,800 characters."],
    totalSize: ["Total teks terlalu panjang. Maksimal 12.000 karakter per proses terjemahan.", "The total text is too long. Each translation request can contain up to 12,000 characters."],
    noText: ["Belum ada teks yang perlu diterjemahkan.", "There is no text to translate yet."],
    missingKey: ["Fitur terjemahan belum diaktifkan. Pemilik website perlu mengatur GOOGLE_TRANSLATE_API_KEY di Vercel.", "Automatic translation is not configured yet. The website owner needs to add GOOGLE_TRANSLATE_API_KEY in Vercel."],
    quota: ["Kuota atau akses layanan terjemahan sedang tidak tersedia. Coba lagi nanti.", "The translation service quota or access is currently unavailable. Please try again later."],
    provider: ["Layanan penerjemah belum dapat memproses CV. Silakan coba lagi.", "The translation provider could not process your CV. Please try again."],
    incomplete: ["Hasil terjemahan tidak lengkap. Silakan coba lagi.", "The translation result is incomplete. Please try again."],
    timeout: ["Proses terjemahan terlalu lama. Periksa koneksi dan coba kembali.", "The translation request took too long. Check your connection and try again."],
    connection: ["Tidak dapat terhubung ke layanan terjemahan.", "Could not connect to the translation service."]
  };
  const pair = messages[key] || messages.provider;
  return english ? pair[1] : pair[0];
}

const rateBuckets = new Map();
const MAX_SEGMENTS = 100;
const MAX_SEGMENT_LENGTH = 1800;
const MAX_TOTAL_CHARACTERS = 12000;

function json(res, status, payload) {
  res.status(status).setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  return res.json(payload);
}

function getClientKey(req) {
  const forwarded = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  return forwarded || String(req.socket && req.socket.remoteAddress || "unknown");
}

function allowRate(ip) {
  const now = Date.now();
  if (rateBuckets.size > 1_000) {
    for (const [key, bucket] of rateBuckets) {
      if (now - bucket.startedAt >= 60_000) rateBuckets.delete(key);
    }
  }
  const bucket = rateBuckets.get(ip);
  if (!bucket || now - bucket.startedAt >= 60_000) {
    rateBuckets.set(ip, { startedAt: now, count: 1 });
    return true;
  }
  if (bucket.count >= 8) return false;
  bucket.count += 1;
  return true;
}

module.exports = async function translateCV(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return json(res, 405, { error: message(req, "method") });
  }

  const origin = req.headers.origin;
  if (!isAllowedOrigin(origin)) {
    return json(res, 403, { error: message(req, "origin") });
  }

  const contentLength = Number(req.headers["content-length"] || 0);
  if (contentLength > 48_000) {
    return json(res, 413, { error: message(req, "requestSize") });
  }

  const clientKey = getClientKey(req);
  if (!allowRate(clientKey)) {
    return json(res, 429, { error: message(req, "rateLimit") });
  }

  const body = typeof req.body === "string" ? (() => {
    try { return JSON.parse(req.body); } catch { return null; }
  })() : req.body;

  if (!body || !["id", "en"].includes(body.sourceLanguage) ||
      !["id", "en"].includes(body.targetLanguage) ||
      body.sourceLanguage === body.targetLanguage ||
      !Array.isArray(body.segments) ||
      body.segments.length < 1 ||
      body.segments.length > MAX_SEGMENTS) {
    return json(res, 400, { error: message(req, "payload") });
  }

  let totalCharacters = 0;
  const seenIds = new Set();
  const segments = [];

  for (const segment of body.segments) {
    if (!segment || typeof segment.id !== "string" ||
        !/^[a-zA-Z0-9._-]{1,100}$/.test(segment.id) ||
        seenIds.has(segment.id) ||
        typeof segment.text !== "string") {
      return json(res, 400, { error: message(req, "segment") });
    }
    const text = segment.text.trim();
    if (!text) continue;
    if (text.length > MAX_SEGMENT_LENGTH) {
      return json(res, 413, { error: message(req, "segmentSize") });
    }
    totalCharacters += text.length;
    if (totalCharacters > MAX_TOTAL_CHARACTERS) {
      return json(res, 413, { error: message(req, "totalSize") });
    }
    seenIds.add(segment.id);
    segments.push({ id: segment.id, text });
  }

  if (!segments.length) {
    return json(res, 400, { error: message(req, "noText") });
  }

  const apiKey = process.env.GOOGLE_TRANSLATE_API_KEY;
  if (!apiKey) {
    return json(res, 503, {
      error: message(req, "missingKey")
    });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 18_000);

  try {
    const googleResponse = await fetch(
      "https://translation.googleapis.com/language/translate/v2?key=" + encodeURIComponent(apiKey),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          q: segments.map((segment) => segment.text),
          source: body.sourceLanguage,
          target: body.targetLanguage,
          format: "text"
        }),
        signal: controller.signal
      }
    );

    const result = await googleResponse.json().catch(() => null);
    if (!googleResponse.ok) {
      const googleCode = result && result.error && result.error.code;
      if (googleCode === 403 || googleCode === 429) {
        return json(res, 429, {
          error: message(req, "quota")
        });
      }
      return json(res, 502, { error: message(req, "provider") });
    }

    const translations = result && result.data && result.data.translations;
    if (!Array.isArray(translations) || translations.length !== segments.length) {
      return json(res, 502, { error: message(req, "incomplete") });
    }

    return json(res, 200, {
      translations: segments.map((segment, index) => ({
        id: segment.id,
        text: String(translations[index].translatedText || "")
      }))
    });
  } catch (error) {
    const timeoutError = error && error.name === "AbortError";
    return json(res, timeoutError ? 504 : 502, {
      error: timeoutError
        ? message(req, "timeout")
        : message(req, "connection")
    });
  } finally {
    clearTimeout(timeout);
  }
};
