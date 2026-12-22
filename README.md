# Al Hidayat

Next.js 16 and React 19. Six languages: English, French, Arabic, Urdu, Roman Urdu and Bengali.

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
| `content/` | Guides, stories, Seerah, duas, names, quiz, books. Texts are written in the order English, Urdu, Roman Urdu, Bengali, Arabic, French. |
| `lib/i18n.ts` | Every button and label. |
| `app/[lang]/` | Pages |
| `.data/` | Accounts, sessions, orders and progress until Supabase is connected. Keep it private and back it up. |
| `supabase/schema.sql` | The tables, for your Supabase project. |

## Habits, occasions, rituals and namaz
- `content/ways-1.ts` to `ways-3.ts`: the 24 pages, one line per text in six languages. `content/namaz-raw.ts`: every word of salah, the instructions, and what to do when something is missed. `content/namaz.ts`: the rules that put a prayer together for each school.
- `hidayat_app/lib/namaz.dart` holds the same rules. After a change run `npm run export-app ../hidayat_app`; the app's test then compares every prayer.
- Sound: the Quran parts come from the five reciters. The other words are read by the device's own Arabic voice until you add recordings in Admin, Recordings. Each recording replaces that voice on the website and in the app.

## Kids corner
- `content/kids.ts`: habits, age groups, duas of the week and missions. Add new habits only at the end of the list, because saved days count on the order. `lib/garden.ts` draws the garden for the website and the app.
- What is kept about a child: a nickname, an age group, the chosen habits, a reward and the good deeds. Removing a child clears it on the account too.

## Name, logo and icons
`lib/brand.ts` draws the emblem. `npm run export-app ../hidayat_app` makes every icon from it: the browser tab, phone icons and the two store pictures in `hidayat_app/store/`.

## Settings

Copy `.env.example` to `.env.local`. Nothing in it is required.

- `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` turn on payments. In Razorpay, add a webhook to `/api/pay/webhook` for `payment.captured` and put its secret in `RAZORPAY_WEBHOOK_SECRET`.
- Gifts are shown in rupees in India, dirhams in the UAE and US dollars elsewhere. Vercel and Cloudflare tell the site the visitor's country; on any other host the visitor's time zone is used. Dirhams and dollars need international payments switched on in Razorpay. The amounts are in `lib/money.ts`, and Admin, Settings can switch other currencies off.
- `SITE_URL` is your public address.

Restart after changing them. `SITE_URL` also needs a new build.

## Mobile app

The app is the separate `hidayat_app` folder. It uses this site as its server: same accounts, membership, books, prices, notice and stories. After changing anything in `content/`, `lib/i18n.ts` or `lib/scene.ts`, run `npm run export-app ../hidayat_app` and build the app again, so both say the same. Stories you write in the admin page reach the app by themselves.

Store links are set in the admin page, under Settings. Ask Al Hidayat (the AI) is off: `AI_ON` in `lib/site.ts`.

## Pictures

All art is drawn in `lib/scene.ts` and `components/Glyph.tsx`. The site promises visitors (Privacy page, "Our adab", from `content/adab.ts`) that it never shows a person, prophet, angel or animal, and never plays music. Keep that promise when you add anything, including book covers and app screenshots.

## Make yourself admin

Create your account on the site or in the app, then run:

    npm run make-admin you@example.com

An admin opens every book and gets the admin page (`/en/admin`, and "Admin" in the app): people, memberships, password resets, sales, 30-day charts, stories, namaz recordings, prices, a message to everyone, store links, a backup file and a list of every admin change. Any other admin is made from there.

## Connect Supabase

Until this is done, everything is saved as files in `.data/`. That works on your computer or a normal server, but not on Vercel.

1. In your Supabase project open SQL Editor, paste all of `supabase/schema.sql` and press Run. If you ran an older copy before, run it again: it only adds what is missing.
2. In Supabase, copy the project URL and the secret key (Project Settings, API Keys).
3. Put them in `.env.local`, or in Vercel under Settings, Environment Variables, as `SUPABASE_URL` and `SUPABASE_SECRET_KEY`. Then restart, or deploy again.
4. Create your account again and run `make-admin` once more. Accounts made in `.data/` are not copied over.

The secret key opens the whole database. Never put it in the app, in a chat or in a `NEXT_PUBLIC_` setting.

## Tests

    npm test             # texts, dates, prayer times, zakat, search, payments, Supabase storage
    npm run build && npm run test:e2e   # real browser; needs Google Chrome (or set CHROME to its path)

## Before opening to the public

1. Ask a scholar to review `content/`, and a fluent reader to check each language.
2. Try one Razorpay test-mode payment with your real keys.
3. Read the terms for each text on the Sources page.

## Opening animation

The crescent and gold line that play when it opens. To change the speed, change `PACE` in `lib/intro.ts`: 1.2 is slower, 0.8 is faster. Keep the website and the app on the same number.
