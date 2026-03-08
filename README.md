This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deployment

### Prerequisites

1. Push the project to GitHub, GitLab, or Bitbucket.
2. Ensure `.env.local` is not committed (it is ignored via `.gitignore`). Use `.env.example` as reference.

### Deploy on Vercel (Recommended)

1. Go to [Vercel](https://vercel.com/new) and sign in with your Git provider.
2. Import the repository. Vercel auto-detects Next.js and configures the build.
3. Add environment variable:
   - **Name:** `NEXT_PUBLIC_SITE_URL`
   - **Value (temporary):** `https://[your-project].vercel.app` (use the URL Vercel assigns)
   - **Value (production):** `https://jevernal.com` when using your custom domain
4. Deploy. Your site will be live at `[your-project].vercel.app`.

### Add Custom Domain

1. In Vercel: Project → **Settings** → **Domains** → Add `jevernal.com`
2. At your domain registrar (GoDaddy, Namecheap, etc.), add the DNS records Vercel provides (typically CNAME or A records).
3. Update `NEXT_PUBLIC_SITE_URL` in Vercel environment variables to `https://jevernal.com`
4. DNS propagation usually completes within 24 hours.

### Alternative: Netlify

Netlify also supports Next.js with zero configuration. Add the same `NEXT_PUBLIC_SITE_URL` environment variable in Site settings → Environment variables, then connect your Git repository.
