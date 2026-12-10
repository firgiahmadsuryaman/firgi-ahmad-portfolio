# Deploy Firgi Portfolio to Vercel

This repository is configured as a plain static site. Vercel should use the repository root as the output directory and must not run the React/esbuild build command. The ready-to-serve entry point is `index.html`; all static files are under `Asset/`.

## Vercel project settings

- Framework Preset: **Other**
- Root Directory: repository root (`./`)
- Build Command: use the value from `vercel.json` (static no-op)
- Output Directory: `.`
- Install Command: use the value from `vercel.json` (static no-op)

`vercel.json` contains these settings. No environment variables are required for the portfolio preview.

## Connect a custom domain

1. Import this GitHub repository into Vercel.
2. Deploy once using the settings above.
3. Open the Vercel project → Settings → Domains.
4. Add the domain you own (for example, `firgiahmad.biz.id` only if that is the domain you intend to use).
5. Follow the exact DNS records Vercel displays at your registrar/DNS provider. Do not copy records from another project; values may differ.
6. Wait until Vercel reports the domain as configured and the HTTPS certificate is issued.

## Local preview

```powershell
npm run dev
```

Open the localhost URL printed by the terminal. The preview server automatically selects the next port if 4173 is already in use.

## Optional React production bundle

The repository also retains React 19 + Framer Motion 12 source in `src/app.jsx`. To compile it locally instead of using the included static preview:

```powershell
npm install
npm run build
```

This is optional for Vercel deployment; do not change the Vercel static build command unless you intentionally want Vercel to install dependencies and compile the React source.
