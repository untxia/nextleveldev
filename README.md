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

- Plain HTML, CSS and JavaScript: no framework and no build step
- [Lenis](https://github.com/darkroomengineering/lenis) for smooth scrolling (self-hosted)
- Google Fonts: Syne, Manrope, JetBrains Mono
- [Netlify](https://www.netlify.com) for hosting and form history
- [Web3Forms](https://web3forms.com) to forward form messages by email
- [Umami](https://umami.is) for analytics

---

## 🗂 Structure

```
nextleveldev/
├── index.html              # Home page: services, FAQ, process, projects, contact
├── boutique.html           # Plans, options and quote request
├── contact.html            # Contact page
├── carte.html              # Digital business card
├── creation-site-internet-artisan-saint-palais.html   # Local landing page (French)
├── mentions-legales.html   # Legal notice and privacy policy
├── netlify.toml            # Security headers
├── manifest.json           # Web app manifest
├── robots.txt
├── sitemap.xml
├── LOGBOOK.md              # What changed, when and why
└── assets/
    ├── offer.js            # Launch offer settings
    ├── mail.js             # Form submission
    ├── season.js           # Monthly header theme
    ├── portal.js           # Menu, section switching and page transitions
    ├── intro.js            # Opening animation, played once per visit
    ├── letters.js, fx.js, bg.js, smooth.js   # Visual effects and scrolling
    ├── *.css               # Styles shared between pages
    └── images, logos, vCard and QR code
```

---

## 🚀 Run locally

You only need [Node.js](https://nodejs.org):

```bash
npx serve .
```

Then open the address shown in the terminal.

Use a server that supports URLs without `.html`, as `serve` does. The menu links to `/boutique`, so opening the files directly or using `python -m http.server` breaks that link.

> ⚠️ **Forms are live, even locally.** Submitting one sends a real email through Web3Forms.

## 🌐 Deployment

The site is hosted on Netlify, at [nextleveldev.fr](https://nextleveldev.fr). It is fully static and needs no build command.

---

## 🔧 Customisation

| What | Where |
|---|---|
| Remaining launch spots (`0` ends the offer) | `PLACES_RESTANTES` in `assets/offer.js` |
| Prices | `index.html`, `boutique.html` and the local landing page, including the structured data |
| French text | Directly in the HTML |
| English text | The `DICT` object in each page; `mentions-legales.html` holds both languages side by side |
| Colours | `:root` CSS variables at the top of each page |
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
