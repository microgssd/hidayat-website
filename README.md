# Hidayat

Next.js 16 and React 19. Five languages: English, Arabic, Urdu, Roman Urdu and Bengali.

## Run it

Needs Node 20.9 or newer.

    npm install
    npm run build
    npm start          # http://localhost:3000

Use `npm run dev` while editing.

## Where things are

| Folder | What it holds |
| --- | --- |
| `data/` | Quran text and translations, hadith library. Do not edit by hand: a test checks the Arabic character by character. |
| `content/` | Guides, stories, Seerah, duas, names, quiz, books. Texts are written in the order English, Urdu, Roman Urdu, Bengali, Arabic. |
| `lib/i18n.ts` | Every button and label. |
| `app/[lang]/` | Pages |
| `.data/` | Accounts, sessions, orders and progress, created on first use. Keep it private and back it up. |

## Settings

Copy `.env.example` to `.env.local`. Nothing in it is required.

- `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` turn on payments. In Razorpay, add a webhook to `/api/pay/webhook` for `payment.captured` and put its secret in `RAZORPAY_WEBHOOK_SECRET`.
- `SITE_URL` is your public address.

Restart after changing them. `SITE_URL` also needs a new build.

## Mobile app links and the AI

Both are in `lib/site.ts`.

- `APP_LINKS`: paste your Play Store and App Store links. The home page notice and buttons change from "Coming soon" to "Download" after the next build.
- `AI_ON`: Ask Hidayat is off. Set it to `true` and add `ANTHROPIC_API_KEY` to bring it back.

## Pictures

All art is drawn in `lib/scene.ts` and `components/Glyph.tsx`. The site promises visitors (Privacy page, "Our adab", from `content/adab.ts`) that it never shows a person, prophet, angel or animal, and never plays music. Keep that promise when you add anything, including book covers and app screenshots.

## Make yourself admin

Create your account on the site, then run:

    npm run make-admin you@example.com

The admin page is at `/en/admin`.

## Storage

Everything is saved as files in `.data/`. That works on your computer or a normal server. Vercel does not keep files, so on Vercel the reading pages, prayer times and trackers work, while accounts and buying stay off until a database is connected. All saving goes through the five methods in `lib/store.ts`, so Supabase needs one new object there.

## Tests

    npm test             # texts, dates, prayer times, zakat, search, payments
    npm run build && npm run test:e2e   # real browser; needs Google Chrome (or set CHROME to its path)

## Before opening to the public

1. Ask a scholar to review `content/`, and a fluent reader to check each language.
2. Try one Razorpay test-mode payment with your real keys.
3. Read the terms for each text on the Sources page.
