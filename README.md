# StadiYums marketing

Front-office deal-book site for stadium operators. Static Next.js export for GitHub Pages.

## Local

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## HubSpot

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_HUBSPOT_PORTAL_ID`
- `NEXT_PUBLIC_HUBSPOT_FORM_ID`
- optional `NEXT_PUBLIC_HUBSPOT_MEETINGS_URL`

The form uses HubSpot’s Forms API from the browser. Until those IDs exist, submit shows a connect-HubSpot notice — it will not fake a sent message.

For GitHub Pages, add the same names as repository Actions secrets.

## GitHub Pages

1. Repo Settings → Pages → Source: GitHub Actions.
2. Push to `main`. The workflow builds with `GITHUB_PAGES=true` and `basePath` `/stadiyums-marketing`.
3. Custom domain: drop `GITHUB_PAGES` (or stop setting it) and set `basePath` to `""` in `next.config.ts`.
