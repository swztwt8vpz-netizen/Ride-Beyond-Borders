# Ride Beyond Borders — Event Website

Pre-launch website for a self-supported ultra-cycling challenge across Europe.
Static HTML/CSS/JS — no build step, no dependencies, deployable on any static host
(GitHub Pages, Netlify, Cloudflare Pages, …).

**Claim:** Beyond Borders. United by the Journey.

## Structure

```
index.html          One-page landing (Hero, Challenge, Route, Places, Spirit, FAQ, Join)
rider-manual.html   Rules, navigation, equipment, safety, organisation
register.html       Registration info + interest form (placeholder, no backend)
css/styles.css      All styles; design tokens at the top
js/main.js          Nav behaviour, scroll reveals, placeholder form handling
js/route-map.js     Route data, interactive SVG map, checkpoint gallery
assets/             Placeholder imagery (clearly labelled, swap with real photos)
```

## Before launch — swap these

- **Event name:** search & replace `Ride Beyond Borders` in the HTML files and
  `css/styles.css` (`.nav__brand`, `.footer__brand`).
- **Claim:** `United by the Journey.` appears in `index.html` (hero + footer) and in
  `js/route-map.js` (finish checkpoint text).
- **Images:** replace `assets/hero-placeholder.svg` (recommended size 1600×1000, JPG/WebP
  works too — update the `background` URL in `.hero` and `.page-hero` in `css/styles.css`)
  and `assets/checkpoints/cp-0*.svg` (800×1000). Keep the `alt` texts accurate.
- **Route facts:** distances and elevation are intentionally shown as `TBA`. When the
  final GPX route is fixed, add `distanceKm` and `elevationM` to each entry in
  `CHECKPOINTS` in `js/route-map.js` — the map panel renders them automatically.
- **GPX download:** add the file under `assets/` and link it from the Rider Manual /
  Registration once published.
- **Legal:** imprint and privacy policy placeholders are marked "coming soon".

## Adding a language (e.g. German)

The site is **bilingual EN/DE**:

- English lives in the repo root, German in `/de/` (`index.html`, `rider-manual.html`,
  `register.html`).
- The `EN | DE` switch in the navigation cross-links the equivalent pages with relative
  URLs, so it works on any static host (including GitHub Pages project URLs).
- Checkpoint names, subtitles, texts, countries and UI labels of the interactive map and
  gallery are bilingual in `js/route-map.js` (`name`, `subtitle`, `text`, `country` take
  `{ en, de }` objects; UI labels live in the `I18N` block). The page's `lang` attribute
  decides which language renders — new languages need an `I18N` entry and per-language
  strings only.
- Route checkpoint labels on the map (SVG) follow the page language automatically.

## Planned extensions

The structure leaves room for: live GPS tracking (embed or link from the map panel),
rider lists, GPX downloads, newsletter integration (replace the placeholder form in
`register.html`) and finisher archives.

## Newsletter (Brevo)

The site has two live Brevo subscription forms (same Brevo form, wired per page):

- Homepage: inside the blue "Join the Journey" section
- Registration page: in the "Register your interest" / "Interesse anmelden" section

The embedded markup is **kept byte-identical to what Brevo generates** (only button
label, placeholder texts, message panels and captcha language are localised) — Brevo's
`sib-` JavaScript depends on its exact DOM, so do not restructure it. All visual
adaptation happens in `css/styles.css` under `/* Embedded Brevo form (sib-*) */`,
overriding Brevo's inline styles with `!important`.

To change form content (fields, texts, list, captcha): edit the form in Brevo and
re-copy the fresh embed code into all four pages (`index.html`, `de/index.html`,
`register.html`, `de/register.html`), then re-apply only the localisation tweaks above.
The Turnstile site key in the embed is bound to the hostnames configured in your
Cloudflare Turnstile widget (currently `swztwt8vpz-netizen.github.io`).

## Local preview

Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```
