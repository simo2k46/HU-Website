# HU — website

The landing page for HU, "The OS for Identity Economies".

It's a static site with no build step: plain HTML, CSS and a little JS.

```
index.html        page markup
styles.css        all styles (design tokens at the top in :root)
main.js           newsletter form handling
assets/           hero image (webp + jpg fallback), favicon
```

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

Any static host works: GitHub Pages (Settings → Pages → deploy from `main`, root), Netlify, Vercel or Cloudflare Pages. No build command is needed, and the publish directory is the repo root.

## To wire up

- **Newsletter**: set `NEWSLETTER_ENDPOINT` in `main.js` to your email provider's form-post URL. Until you do, the form only validates the address and shows a confirmation; no email is stored.
- **CTA links**: "Create ID", "Apply", "Buy an Avatar" and "Join" all point to `#join` for now. Replace the `href`s in `index.html` with the real destinations.
