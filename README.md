# Sahil Raj Malla

Personal portfolio for Sahil Raj Malla, HR leader and pioneer.

Live site: [https://www.sahilrajmalla.com.np](https://www.sahilrajmalla.com.np)

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Cloudflare

This site deploys to the existing OpenNext Cloudflare Worker `isahilrajmalla`.

```bash
npx opennextjs-cloudflare build
npx wrangler deploy --dry-run
```

## CV

The downloadable CV is served from `public/Sahil-Raj-Malla-CV.pdf`. `public/resume.pdf` is kept as the same file so older links continue to work. `public/_headers` asks Cloudflare to download the file as `Sahil-Raj-Malla-CV.pdf`.
