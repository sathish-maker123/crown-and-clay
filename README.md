# Crown & Clay

Crown & Clay is a Next.js 15 website for Naresh Nayak.

## First page
The homepage is intentionally minimal: it shows only the Crown & Clay name, with Naresh Nayak at the bottom.

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production

```bash
npm run build
npm start
```

## Inquiry backend

The contact form posts to `/api/inquiries`. It uses Resend to send inquiries to `INQUIRY_TO_EMAIL`.

Copy `.env.example` to `.env.local` and configure:

- `RESEND_API_KEY`
- `INQUIRY_TO_EMAIL` (defaults to `banothbanothsathish@gmail.com`)
- `INQUIRY_FROM_EMAIL`

Never commit `.env.local` or API keys.
