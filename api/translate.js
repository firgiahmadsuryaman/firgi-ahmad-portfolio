const ALLOWED_ORIGINS = new Set([
  "https://www.firgiahmad.web.id",
  "https://firgiahmad.web.id",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:8000",
  "http://127.0.0.1:8000"
]);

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
    return json(res, 405, { error: "Method tidak didukung." });
  }

  const origin = req.headers.origin;
  if (!origin || !ALLOWED_ORIGINS.has(origin)) {
    return json(res, 403, { error: "Permintaan berasal dari domain yang tidak diizinkan." });
  }

  const contentLength = Number(req.headers["content-length"] || 0);
  if (contentLength > 24_000) {
    return json(res, 413, { error: "Data terjemahan terlalu besar. Coba kurangi panjang CV." });
  }

  const clientKey = getClientKey(req);
  if (!allowRate(clientKey)) {
    return json(res, 429, { error: "Terlalu banyak permintaan. Silakan tunggu sebentar sebelum mencoba lagi." });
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
    return json(res, 400, { error: "Format data terjemahan tidak valid." });
  }

  let totalCharacters = 0;
  const seenIds = new Set();
  const segments = [];

  for (const segment of body.segments) {
    if (!segment || typeof segment.id !== "string" ||
        !/^[a-zA-Z0-9._-]{1,100}$/.test(segment.id) ||
        seenIds.has(segment.id) ||
        typeof segment.text !== "string") {
      return json(res, 400, { error: "Bagian CV yang dikirim tidak valid." });
    }
    const text = segment.text.trim();
    if (!text) continue;
    if (text.length > MAX_SEGMENT_LENGTH) {
      return json(res, 413, { error: "Ada bagian CV yang terlalu panjang. Maksimal 1.800 karakter per bagian." });
    }
    totalCharacters += text.length;
    if (totalCharacters > MAX_TOTAL_CHARACTERS) {
      return json(res, 413, { error: "Total teks terlalu panjang. Maksimal 12.000 karakter per proses terjemahan." });
    }
    seenIds.add(segment.id);
    segments.push({ id: segment.id, text });
  }

  if (!segments.length) {
    return json(res, 400, { error: "Belum ada teks yang perlu diterjemahkan." });
  }

  const apiKey = process.env.GOOGLE_TRANSLATE_API_KEY;
  if (!apiKey) {
    return json(res, 503, {
      error: "Fitur terjemahan belum diaktifkan. Pemilik website perlu mengatur GOOGLE_TRANSLATE_API_KEY di Vercel."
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
          error: "Kuota atau akses layanan terjemahan sedang tidak tersedia. Coba lagi nanti."
        });
      }
      return json(res, 502, { error: "Layanan penerjemah belum dapat memproses CV. Silakan coba lagi." });
    }

    const translations = result && result.data && result.data.translations;
    if (!Array.isArray(translations) || translations.length !== segments.length) {
      return json(res, 502, { error: "Hasil terjemahan tidak lengkap. Silakan coba lagi." });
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
        ? "Proses terjemahan terlalu lama. Periksa koneksi dan coba kembali."
        : "Tidak dapat terhubung ke layanan terjemahan."
    });
  } finally {
    clearTimeout(timeout);
  }
};
