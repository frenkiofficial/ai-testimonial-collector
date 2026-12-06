# AI Testimonial Collector

Collect customer reviews, see your average rating at a glance, approve the good ones, and turn them into website-ready proof — with a polite request message and an embed snippet generated for you.

**Live demo:** https://frenkiofficial.github.io/ai-testimonial-collector/

## What it does

- **Rating summary** — average rating (4.13 / 5 across 8 sample testimonials), totals, published vs pending counts, and a 5-to-1 star distribution chart.
- **Filter + search** — filter by minimum rating (5★ only, 4★ & up…) and by status, or search by name, business, service or words in the quote.
- **Approval workflow** — new testimonials start as *pending*. Publish or unpublish any card with one click; only published ones belong on your site.
- **Add a testimonial** — form with name, business, service, star rating and quote, with validation (name required, quote ≥ 10 characters).
- **Request generator** — enter a customer's name, business and the service you delivered, and get a friendly, ready-to-send message asking for 2–3 sentences — copy it with one click.
- **Embed code** — click "Embed code" on any testimonial to get a clean HTML `<blockquote>` snippet with stars, name and business, ready to paste into any website.

## How it works

Pure HTML, CSS and JavaScript — no build step, no API key, no server. Open `index.html` in a browser or serve the folder with any static host. Testimonials and the request template live in `data.js`; averages, filters and the embed generator live in `app.js`.

## Files

- `index.html` — page structure
- `styles.css` — styling
- `app.js` — rating math, filters, request + embed generators, UI
- `data.js` — sample testimonials, services and request template

---

Built by [@frenkiofficial](https://github.com/frenkiofficial)
