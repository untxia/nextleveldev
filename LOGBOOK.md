# Logbook

What changed on [nextleveldev.fr](https://nextleveldev.fr), when and why. Newest entries come first.

This file is public: never write passwords, client details or unfixed security issues here.

---

## To do

- [ ] Merge the 2 December pull request, then send a real test message through each form
- [ ] Publish a first client testimonial (the section is ready but hidden in `index.html`)
- [ ] Create or check the Google Business Profile, with details that match the site

---

## 2 December 2026 — Visibility audit and security headers

**Status: in a pull request, not published yet.**

**Why:** an audit of the site found no phone number on the main pages, no FAQ on the home page, no privacy notice near the forms and no page targeting local searches.

**Done**

- Added a clickable phone number to the contact page and the legal notice.
- Added the full business address to the legal notice.
- Made French the default language for every visitor. English is one click away.
- Added a six-question FAQ to the home page, in French and English, with structured data.
- Created a landing page for tradespeople in Saint-Palais.
- Added a privacy notice under the three forms.
- Updated the privacy policy: it now names Web3Forms and no longer mentions a service the site had stopped using.
- Settled on URLs without `.html` in the sitemap, canonical tags and menu.
- Added security headers in `netlify.toml`.
- Added anonymous counting of phone clicks and sent forms.
- Rewrote the README in English to match the current site, and started this logbook.
- Removed the MIT License.

**Decisions**

- **A discreet phone number:** the audit suggested showing it everywhere. It stays off the home page, the footers and the data given to search engines, so visitors are guided to the forms first.
- **French by default:** the site targets local tradespeople. Browsers set to another language, possibly including search engine robots, used to get the English version.
- **A notice instead of a consent checkbox:** the forms are only used to answer a request and prepare a quote.
- **All rights reserved instead of MIT:** the license let anyone reuse the site's code, while the legal notice forbids it. Copies made earlier under MIT keep that license.
- **No invented testimonials:** the section stays hidden until a real client has given one.

**Checked:** every page in Chrome, on desktop and mobile sizes, with the security headers on. Form submissions were simulated, so real email delivery still needs a test after publishing.

## 24 November 2026 — Redesign

- Added an opening animation, played once per visit, and page transitions.
- Rebuilt the home page around an introduction to Christophe and an illustrated menu.
- Switched the home page to showing one section at a time.
- Drew a header scene for each of the 12 months.
- Fixed mobile and iPhone issues: field sizes, overflow and tap areas.

## 23 November 2026 — Form messages by email

- Form messages now go through Web3Forms as well as Netlify. A submission succeeds if either service receives it.

## 8 November 2026 — New prices and local focus

- Introduced the Essentiel, Visible and Sérénité plans, with a launch offer limited to five clients.
- Refocused the site on the Basque Country and Béarn. Remote work is still offered.
- Added the monthly header theme and a monthly maintenance option.
- Removed the street address from the legal notice and added the ordering terms.

## 7 November 2026 — Analytics and digital business card

- Added cookie-free analytics with Umami.
- Created the digital business card, with a vCard, a QR code and a phone number.
- Added smooth scrolling and reworked the animations to run more smoothly.

## 6 November 2026 — New site online

- Replaced the old home page and put the shop and legal notice online at nextleveldev.fr.
- Added real forms, with email links kept as a fallback, and a dedicated contact page.
- Updated the showcased projects: MoodCast, CVlink and ChantierBot.

## 4 November 2026 — French and English

- Added the language switch and English translations to the home page and shop previews.
- Corrected the contact email address.

## 24 September 2026 — Clean-up and first prices

- Added preview versions of the home page and shop.
- Moved the site to the root of the repository and removed stray files.
- Added a pricing section to the home page.

## 28 July 2026 — Start of the repository

- Uploaded the first files.

---

## Template for a new entry

```markdown
## Day Month Year — Short title

**Why:** the problem or goal.

**Done**

- What changed.

**Decisions**

- What was chosen, and why.

**Checked:** what was tested, and what was not.
```
