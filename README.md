# Expresso Solutions — Company Website

A fast, modern, fully responsive marketing website for a web/app development studio.
Built with **Next.js 15 (App Router)**, **TypeScript** and **Tailwind CSS**, and designed to
deploy to **Vercel** for free with excellent performance (static-first, no backend server).

The contact/interest form submits **client-side** to two free services:
- **Web3Forms** → emails every enquiry to your inbox.
- **Google Apps Script** → logs every enquiry to a Google Sheet you own.

No paid services. No backend to maintain.

---

## ✨ Features

- Responsive design (mobile, tablet, desktop) with a mobile nav menu
- Home page: hero, services, why-choose-us, tech stack, process, testimonials, FAQ, CTA
- Dedicated **About**, **Services**, **Blog** (with individual posts) and **Contact** pages
- Contact form with validation, spam honeypot, email + Google Sheet delivery
- SEO built in: metadata, OpenGraph, `sitemap.xml`, `robots.txt`, favicon
- All content lives in one file: [`config/site.ts`](config/site.ts)

---

## 🚀 Quick start (local)

```bash
npm install
cp .env.local.example .env.local   # then fill in the values (see below)
npm run dev
```

Open http://localhost:3000

---

## ⚙️ Configure the contact form (both free)

### 1) Email delivery — Web3Forms (2 minutes)

1. Go to <https://web3forms.com>, enter your email, and copy the **Access Key**.
2. Put it in `.env.local`:
   ```
   NEXT_PUBLIC_WEB3FORMS_KEY=your-access-key
   ```
Every submission now emails you. (Free tier: 250 submissions/month.)

### 2) Google Sheet logging — Apps Script (5 minutes)

Full step-by-step instructions are inside [`google-apps-script.gs`](google-apps-script.gs).
In short:

1. Create a Google Sheet, open **Extensions → Apps Script**.
2. Paste the contents of `google-apps-script.gs`, then **Deploy → New deployment → Web app**
   (Execute as *Me*, access *Anyone*).
3. Copy the **Web app URL** and add it to `.env.local`:
   ```
   NEXT_PUBLIC_SHEETS_URL=https://script.google.com/macros/s/..../exec
   ```

> The form works with either service alone. If you skip the Sheet, email still works, and vice-versa.

---

## ✏️ Editing content

Almost everything — company name, contact details, services, technologies, why-choose-us,
process, FAQs, testimonials, clients and blog posts — is in **[`config/site.ts`](config/site.ts)**.
Search the file for `TODO` to find the placeholders you should replace with your real details:

- Company name, phone, location, social links
- Marketing stats
- Add testimonials / client logos when you have them (they're empty by design)

---

## ☁️ Deploy to Vercel (free)

1. Push this repo to GitHub (already done if you're reading this there).
2. Go to <https://vercel.com>, click **Add New → Project**, and import the repo.
3. Framework preset auto-detects **Next.js** — no config needed.
4. Under **Environment Variables**, add:
   - `NEXT_PUBLIC_WEB3FORMS_KEY`
   - `NEXT_PUBLIC_SHEETS_URL` (optional)
   - `NEXT_PUBLIC_SITE_URL` → your final URL, e.g. `https://expresso-solutions.vercel.app`
5. Click **Deploy**. Done — every `git push` afterwards auto-deploys.

Because the site is static-first, first paint is near-instant and hosting stays within Vercel's free tier.

---

## 🧰 Tech stack

| Layer     | Choice                          |
|-----------|---------------------------------|
| Framework | Next.js 15 (App Router)         |
| Language  | TypeScript                      |
| Styling   | Tailwind CSS                    |
| Icons     | lucide-react                    |
| Hosting   | Vercel                          |
| Form      | Web3Forms + Google Apps Script  |

---

## 📁 Project structure

```
config/site.ts            All editable content & branding
google-apps-script.gs     Paste into Google Apps Script for Sheet logging
src/
  app/
    layout.tsx            Root layout, metadata, nav + footer
    page.tsx              Home
    about/                About page
    services/             Services page
    blog/                 Blog list + [slug] post pages
    contact/              Contact page
    sitemap.ts, robots.ts SEO
  components/             Reusable UI (Hero, Services, ContactForm, …)
  lib/                    Small helpers
```

---

## 📜 Scripts

```bash
npm run dev     # local dev server
npm run build   # production build
npm run start   # run the production build locally
npm run lint    # lint
```
