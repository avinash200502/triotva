# Triotva

This is a Next.js app with an API route for contact form email delivery.

## Local Development

1. Copy `.env.example` to `.env.local`.
2. Fill in your SMTP and contact values.
3. Start the dev server:

```bash
npm run dev
```

## Vercel Deployment (Production Ready)

### 1) Import the repository into Vercel

- Create a new Vercel project and select this repository.
- Framework preset should auto-detect as **Next.js**.
- Build command: `npm run build`
- Output setting: default for Next.js

### 2) Configure Environment Variables in Vercel

Set these variables for the Production environment:

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_SECURE`
- `SMTP_USER`
- `SMTP_PASS`
- `SMTP_FROM`
- `CONTACT_TO`

Use `.env.example` as the key reference for expected values.

### 3) Deploy

- Trigger deployment from Vercel dashboard or by pushing to your production branch.
- Contact form requests run in a Node.js serverless function (`src/app/api/contact/route.js`).

## Notes

- The contact API now validates required environment variables and returns a clear error when configuration is missing.
- The route is pinned to Node.js runtime and allows up to 30s execution time for SMTP delivery.
