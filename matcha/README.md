# Kumo Matcha — shop website

![Kumo Matcha preview](preview.png)

A static storefront for selling matcha. Plain HTML, CSS and JavaScript, no build step.
Open `index.html` in a browser (or run `python3 -m http.server` in this folder).

| File | Purpose |
| --- | --- |
| `index.html` | Hero, product grid, farm story, brewing guide, reviews, newsletter, cart drawer |
| `css/style.css` | Styling. Brand colours are CSS variables at the top |
| `js/main.js` | Product list (`PRODUCTS`), filters, cart with quantities and free-shipping bar, newsletter form |
| `assets/*.svg` | All graphics: logo, hero bowl and whisk, four product illustrations, wave pattern |

## Customising
- **Products and prices:** edit `PRODUCTS` in `js/main.js`.
- **Free-shipping threshold:** `FREE_SHIP` in `js/main.js`.
- **Brand name:** search for "Kumo Matcha" in `index.html`.

## Before selling for real
- **Checkout** is a demo. Connect a payment provider (Stripe Checkout, Shopify Buy Button, Snipcart…) at the `TODO` in `js/main.js`.
- **Newsletter** form: connect your mailing-list provider at the other `TODO`.
- Reviews and stats on the page are placeholders. Replace them with real ones.
