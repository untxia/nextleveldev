# NextLevel Dev — Freelance web developer site

The website of **NextLevel Dev**, Christophe Datcharry's freelance web development business in the French Basque Country. It presents fixed-price websites for tradespeople and shops, along with custom web applications and AI integration.

> `{ CODE. BUILD. AUTOMATE. INNOVATE. }`

**🔗 Live site: [nextleveldev.fr](https://nextleveldev.fr)** · **📓 Project history: [LOGBOOK.md](LOGBOOK.md)**

---

## ✨ Features

- **French by default, with an English version**: a language switch remembers the visitor's choice. The local landing page is in French only.
- **Quote builder**: visitors pick a plan and options, see the estimate update live, then send the request. There is no online payment.
- **Contact forms** delivered by email, with a honeypot against spam.
- **Launch offer** that can be switched off from a single file, which restores the regular prices across the site.
- **Monthly theme**: an illustrated header scene that changes on the first of each month.
- **Digital business card** with a downloadable vCard and a QR code.
- **Cookie-free analytics** with Umami.

## 🧱 Stack

- [Astro](https://astro.build) 5, building a fully static site (one `.html` file per page, same URLs as before)
- Plain CSS and JavaScript for the styles and effects, served from `public/assets`
- [Lenis](https://github.com/darkroomengineering/lenis) for smooth scrolling (self-hosted)
- Google Fonts: Archivo (titles), Manrope (text), JetBrains Mono (small tech touches)
- [Netlify](https://www.netlify.com) for hosting and form history
- [Web3Forms](https://web3forms.com) to forward form messages by email
- [Umami](https://umami.is) for analytics

---

## 🗂 Structure

```
nextleveldev/
├── src/
│   ├── layouts/Base.astro  # Shared <head>: SEO, sharing, icons, fonts, analytics
│   ├── components/         # Footer, launch offer banner
│   └── pages/              # One file per page
│       ├── index.astro     # Home page: services, trades, FAQ, process, projects, contact
│       ├── boutique.astro  # Plans, options and quote request
│       ├── contact.astro   # Contact page
│       ├── carte.astro     # Digital business card
│       ├── creation-site-internet-artisan-saint-palais.astro   # Local landing page (French)
│       └── mentions-legales.astro   # Legal notice and privacy policy
├── astro.config.mjs
├── netlify.toml            # Build settings and security headers
├── LOGBOOK.md              # What changed, when and why
└── public/                 # Copied as is: manifest.json, robots.txt, sitemap.xml and
    └── assets/
    ├── offer.js            # Launch offer settings
    ├── mail.js             # Form submission
    ├── season.js           # Monthly header theme
    ├── portal.js           # Menu, section switching and page transitions
    ├── intro.js            # Opening animation, played once per visit
    ├── letters.js, fx.js, bg.js, smooth.js   # Visual effects and scrolling
    ├── artisan.css         # Light « workshop » theme for tradespeople, loaded last
    ├── *.css               # Styles shared between pages
    └── images, logos, vCard and QR code
```

---

## 🚀 Run locally

You need [Node.js](https://nodejs.org) 22:

```bash
npm install
npm run dev       # live preview while editing
npm run build     # builds the site into dist/
npm run preview   # serves dist/ to check the final result
```

> ⚠️ **Forms are live, even locally.** Submitting one sends a real email through Web3Forms.

## 🌐 Deployment

The site is hosted on Netlify, at [nextleveldev.fr](https://nextleveldev.fr). Netlify runs `npm run build` and publishes the `dist` folder (see `netlify.toml`).

---

## 🔧 Customisation

| What | Where |
|---|---|
| Remaining launch spots (`0` ends the offer) | `PLACES_RESTANTES` in `assets/offer.js` |
| Prices | `src/pages/index.astro`, `boutique.astro` and the local landing page, including the structured data |
| French text | Directly in the page files in `src/pages` |
| English text | The `DICT` object in each page; `mentions-legales.astro` holds both languages side by side |
| Colours | `public/assets/artisan.css` (theme) and the `:root` variables at the top of each page |
| Monthly theme | `assets/season.js`; add `?mois=12` to the URL to preview a month |
| Form delivery | `assets/mail.js` |

**Two things to remember when editing:**

- **Changing French text:** update the matching key in `DICT` too. The English translation is looked up by the exact French text.
- **Adding an external service** (script, font, API): allow its domain in the `Content-Security-Policy` in `netlify.toml`, or browsers will block it.

---

## 🔍 SEO

- A unique title, description and canonical URL for each page
- Open Graph tags on every page except the legal notice
- JSON-LD structured data: local business, service and FAQ
- `sitemap.xml` and `robots.txt`

## 🔒 Security and privacy

- Security headers set in `netlify.toml`: Content Security Policy, framing protection, referrer and permissions policies
- No cookies and no advertising trackers
- A privacy notice under every form
- The Web3Forms key in `assets/mail.js` is a public key, designed to be visible in the browser. Never commit private keys to this repository.

## ♿ Accessibility

- Animations are reduced or turned off when the visitor has enabled `prefers-reduced-motion`
- Visible keyboard focus
- Form results are announced to screen readers

---

## 📄 Copyright

© 2026 NextLevel Dev, Christophe Datcharry. All rights reserved.

The code, texts, images, logo and brand identity may not be copied or reused without prior written permission. This does not apply to third-party components such as [Lenis](https://github.com/darkroomengineering/lenis), which keep their own licenses.
