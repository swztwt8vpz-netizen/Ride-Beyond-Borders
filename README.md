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

The site is English-only for now. Cleanest path later: duplicate the HTML files into a
`/de/` folder, translate, and add a language switcher in the nav. Route checkpoint
names/subtitles live in `js/route-map.js` and can be duplicated per language.

## Planned extensions

The structure leaves room for: live GPS tracking (embed or link from the map panel),
rider lists, GPX downloads, newsletter integration (replace the placeholder form in
`register.html`) and finisher archives.

## Local preview

Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```
