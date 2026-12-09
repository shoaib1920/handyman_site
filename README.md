# "Alive" handyman site (outreach template)

Next.js (App Router) + TypeScript + Tailwind v4 + GSAP/ScrollTrigger. No 3D libraries: CSS transforms and inline SVG only.
Default placeholder business: **Northside Handyman Co.** in the placeholder town of Larkspur Ridge, Cedar County (US conventions: dollars, (555) numbers, ZIP codes, "Text us" instead of WhatsApp). Swap the name, city and phone for each prospect.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## How to rebrand for a new prospect in 10 minutes

Everything business-specific lives in **`config/business.ts`**. Colours flow into CSS variables
(`--c-primary / --c-accent / --c-ink / --c-paper`), so the whole site re-themes from that one file.

1. **Identity (2 min):** `name`, `logoText`, `logoSub`, `tagline`, `heroLines` (the middle line is highlighted), `description`, `city`, `region`, `currency`, `siteUrl`.
2. **Contact (1 min):** `phone` (display), `phoneHref` (`+1…`), `smsHref` (for the "Text us" links), `email`.
3. **Colours (1 min):** `colors.primary / accent / ink / paper`. Keep `accent` bright and `ink` dark so button text stays readable (the site uses ink-on-accent).
4. **Services & prices (2 min):** `services` (title, description, `from` price, `tool`: hammer / brush / drill / wrench / bulb / saw) and `estimator` ranges (job base low/high × size × urgency).
5. **Area (1 min):** `areas` (name, ZIP `prefixes` (first 3 digits), minutes away, map `x`/`y` 0–100) and `areaHomeBase`.
6. **Hours, FAQs (1 min):** `hours`, `openingHoursSpec`, `faqs`.
7. **Social proof (1 min):** replace `stats`, `reviews`, `recentJobs`, `beforeAfter` with real, permissioned content when you have it. Until then leave **`DEMO_MODE = true`**: all sample reviews, stats, jobs and photos are visibly labelled "Sample".
8. **Deploy:** push to Vercel. Set `siteUrl` to the real domain first (sitemap, OG image and JSON-LD use it).

### Before you flip `DEMO_MODE` to `false`
- Replace every sample review, figure, job and photo. Never present fake activity as real.
- Do not add awards, licences or insurance claims unless they are true and evidenced.
- Replace the `[Replace with…]` placeholder FAQ answer.

## Quote delivery (TODO)
`app/api/quote/route.ts` validates and **logs** requests only. Wire up email (Resend/Postmark) or an SMS API such as Twilio where the `TODO` comment is. Photo uploads currently send filenames only.

## Extras
`app/not-found.tsx` (branded 404), `app/icon.tsx` + `apple-icon.tsx` (generated from brand colours), `app/privacy` (placeholder policy), skip-to-content link, scroll progress bar, magnetic buttons.

## Pages
`/` (home), `/services`, `/work` (before/after + gallery), `/pricing` (estimator + FAQ), `/areas`, `/contact` (quote form). Shared layout, route wipe via `app/template.tsx`. The quote form can be prefilled from the pegboard / estimator via `lib/prefill.ts`.

## Photos
`public/photos/` holds free-licence Unsplash photos (credit in `photoCredit` in `config/business.ts`, shown in the footer). The `*-before.jpg` / `*-after.jpg` pairs are different stock photos of similar jobs (not the same site) and are labelled as samples. Replace them with the prospect's real job photos and update `beforeAfter` / `services[].photo` in the config.

## What's in the box
| Moment | File |
|---|---|
| House that gets fixed (hero) | `components/Hero.tsx`, `hero.css` |
| Cursor toolbox / touch ripples | `components/CursorToolbox.tsx` |
| Pegboard services (pinned) | `components/Pegboard.tsx` |
| A job in layers (scroll-scrubbed blueprint) | `components/JobLayers.tsx` |
| Before / after slider | `components/BeforeAfter.tsx` |
| Sample activity ticker | `components/JobTicker.tsx` |
| Estimate builder | `components/Estimator.tsx` |
| Service area map | `components/ServiceArea.tsx` |
| Quote form (screw progress, toolbox success) | `components/QuoteForm.tsx` |
| Mobile action bar, loader, wipes | `MobileBar.tsx`, `Loader.tsx`, `Wipe.tsx` |

## Motion & accessibility notes
- Pinned sections use CSS `position: sticky` with ScrollTrigger progress, and fit 375×667 and 1024×768.
- `prefers-reduced-motion`: pins become static layouts, drawings render complete, content is never hidden behind an animation.
- The native cursor is hidden only while a tool cursor is showing, never over links, buttons or form fields. Touch devices get tap ripples.

## Per-prospect checklist
- [ ] Name, logo text, tagline, hero lines
- [ ] Phone, text number, email
- [ ] Colours checked on the hero (contrast of ink on accent)
- [ ] Services, prices, estimator ranges
- [ ] Areas, ZIP prefixes, map positions
- [ ] Hours and FAQs (no unverified licence/insurance claims)
- [ ] Real reviews/stats/photos, or keep `DEMO_MODE = true`
- [ ] `siteUrl` set to the real domain
- [ ] Quote API wired to email/SMS
