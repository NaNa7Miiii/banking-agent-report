# Banking Agent — Report Site

A single-page site that previews the research paper, offers a PDF download, and links to the GitHub repository. Built with Next.js 14 (App Router), Tailwind CSS, shadcn/ui, and `@react-pdf-viewer/core` (PDF.js).

## Local development

```bash
npm install
npm run dev
```

The site runs at http://localhost:3000.

## Files

- `public/report.pdf` — the downloadable/previewable PDF (replace if needed).
- `components/hero.tsx` — hero section with CTAs.
- `components/features.tsx` — four-agent feature grid.
- `components/report-section.tsx` — client wrapper that dynamic-imports the PDF viewer (ssr disabled).
- `components/report-viewer.tsx` — the PDF.js-powered viewer.
- `app/layout.tsx` — global metadata / OG / fonts.
- `app/globals.css` — Tailwind base, design tokens, aurora/grid/shine utilities.

## Deployment (Vercel)

1. Push this `report-site/` folder to a GitHub repository (it can be its own repo or a subfolder; Vercel supports a `rootDirectory` setting).
2. Import the repo on https://vercel.com/new.
3. Framework preset is auto-detected as **Next.js**. If `report-site` is a subfolder, set **Root Directory** to `report-site`.
4. Deploy — you will get `https://<project>.vercel.app`.

## Generate the QR code

1. Copy the deployment URL.
2. Go to https://www.qr-code-generator.com/ (or any other QR tool) and paste the URL.
3. Download the PNG/SVG and save it wherever you print or share it.

## Swap the PDF

Replace `public/report.pdf` with a new file using the same name, redeploy, and the preview updates automatically.

## Notes

- The PDF viewer is client-only (`ssr: false`) because `@react-pdf-viewer` relies on `window`.
- The PDF.js worker is loaded from unpkg CDN. If you prefer to self-host, copy `node_modules/pdfjs-dist/build/pdf.worker.min.js` into `public/` and change the `workerUrl` in `components/report-viewer.tsx`.
- Make sure the GitHub repo is public, otherwise the "View on GitHub" link shows a 404 to anonymous visitors.
