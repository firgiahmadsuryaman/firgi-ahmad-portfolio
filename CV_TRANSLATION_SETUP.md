# CV Builder — Google Cloud Translation setup

The CV builder is published as one page at `https://www.firgiahmad.web.id/buat-cv-gratis/`. The ID / EN switch in the page header changes the interface language and loads the matching-language sample CV while the visitor is still viewing untouched demo data. The document input and output language selectors remain separate so visitors can prepare an Indonesian or English PDF without changing the interface language.

The former `/free-cv-builder/` URL permanently redirects to the same page. There is no separate English landing page.

The CV builder works without translation credentials. Indonesian and English input are both supported. The server-side translation endpoint is used only when a visitor explicitly asks to translate the CV into the other language.

## 1. Create a Google Cloud project

1. Open the [Google Cloud Console](https://console.cloud.google.com/).
2. Create or select a project dedicated to this CV builder.
3. Enable billing for the project. Google's current Cloud Translation Basic NMT pricing applies a monthly $10 credit to the first 500,000 text characters. Usage beyond the included credit is currently priced at $20 per 1,000,000 characters. The credit is non-transferable and does not roll over; check the live pricing page and your account's eligibility before enabling public translation.
4. Open **APIs & Services → Library** and enable **Cloud Translation API**.

Official documentation:
- [Cloud Translation pricing and included monthly credit](https://cloud.google.com/products/translate/pricing)
- [Cloud Translation Basic v2 translate API](https://docs.cloud.google.com/translate/docs/reference/rest/v2/translate)
- [API-key authentication](https://docs.cloud.google.com/translate/docs/authentication)
- [Supported languages](https://docs.cloud.google.com/translate/docs/languages)

## 2. Create and restrict an API key

1. Open **APIs & Services → Credentials**.
2. Select **Create credentials → API key**.
3. Restrict the key to **Cloud Translation API** under API restrictions.
4. Do not commit the key to GitHub and do not add it to browser JavaScript.
5. For server-side Vercel requests, do not use a website HTTP-referrer restriction. The key should instead be restricted to the Translation API and kept as a server environment variable.

## 3. Add the key to Vercel

In the Vercel dashboard:

1. Open the portfolio project.
2. Go to **Settings → Environment Variables**.
3. Add:
   - Name: \`GOOGLE_TRANSLATE_API_KEY\`
   - Value: the restricted Google API key
   - Environment: Production (add Preview too only when you intend to test previews).
4. Save the variable and redeploy the project.

For Vercel Preview deployments, add the same key to the Preview environment only when you intend to test translation. The endpoint automatically allows the current Vercel deployment host using the `VERCEL_URL` system variable. For a separate custom preview hostname, optionally add a comma-separated `CV_TRANSLATE_ALLOWED_ORIGINS` environment variable containing the exact HTTPS origin(s), without paths.

The endpoint is available at \`/api/translate\`. The API key is read only by the server-side function and is never sent to the browser.

## 4. Set usage controls

Before sharing the tool publicly:

1. Open **APIs & Services → Cloud Translation API → Quotas & System Limits**.
2. Review the request and character quotas. Set conservative limits suitable for the expected traffic.
3. Create a billing budget and email alerts in **Billing → Budgets & alerts**.
4. Monitor API usage regularly. A billing budget alert is a notification, not a guaranteed hard spending cap; use API quotas and key restrictions as well.

The endpoint validates the language pair, limits the request to 100 text segments and 12,000 characters per translation, limits each segment to 1,800 characters, rejects unsupported origins, and applies a best-effort per-instance limit of 8 requests per minute per client IP. The in-memory rate limit is best-effort because serverless instances can scale independently. Google Cloud quotas and API-key restrictions are the authoritative provider-side usage controls.

## 5. Privacy and user experience

- CV data and profile photos are kept in the visitor's browser storage by the website.
- When a visitor selects a different document language and requests translation, only the text fields required for translation are sent to Google Cloud Translation through \`/api/translate\`.
- The website does not keep a server-side CV database or upload the profile photo to the translation provider.
- Names, email addresses, phone numbers, locations, company and institution names, and URLs are not sent as translation segments.
- The visitor should review all translated wording before sending the CV to an employer. Machine translation does not guarantee a perfect or legally appropriate translation.

If \`GOOGLE_TRANSLATE_API_KEY\` is not configured or the provider quota is unavailable, the builder still works in the selected input language; only automatic translation is unavailable.
