# Sellwright

Portfolio website for Sellwright, an eBay account management agency for sellers in the UK, Australia and the US.

Built with Next.js 16 (App Router, TypeScript) and deployed on Vercel.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit content

Almost everything on the site lives in `lib/content.ts`:

| What | Where in `lib/content.ts` |
| --- | --- |
| Name, email, description | `site` |
| Services | `services` |
| Profit splits | `splits` |
| Process steps | `steps` |
| Monthly sales results | `results` |
| Track record | `facts` |
| FAQ | `faqs` |

### Updating monthly results

1. In eBay Seller Hub, go to Performance → Sales and download the **Listings sales report** for one month.
2. Take the totals from the report:
   - `totalSales` = sum of "Total sales (includes taxes)"
   - `units` = sum of "Quantity sold"
   - `net` = sum of "Net sales (net of selling costs)"
   - `avgPrice` = `totalSales / units`
3. Use generic product names in `top` (no brand names, no item IDs).
4. Commit and push. Vercel redeploys automatically.

## Project structure

```
app/
  layout.tsx      fonts, metadata, header and footer
  page.tsx        home page
  privacy/        privacy policy
  globals.css     all styles and colour tokens
  icon.svg        favicon
components/       page sections
lib/content.ts    site content
```

## Deploy

The repo is connected to Vercel. Every push to `main` deploys to production.

Set the environment variable `NEXT_PUBLIC_SITE_URL` in Vercel to the live URL (for example `https://sellwright.vercel.app`) so the sitemap and social previews use the right address.
