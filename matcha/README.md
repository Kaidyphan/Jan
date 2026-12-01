# Kumo Matcha — shop website

![Kumo Matcha preview](preview.png)

A static storefront for selling matcha. Plain HTML, CSS and JavaScript, no build step.
Open `index.html` in a browser (or run `python3 -m http.server` in this folder).

| File | Purpose |
| --- | --- |
| `index.html` | Home: hero, product grid, farm story, brewing guide, reviews, newsletter |
| `about.html` | About page: brand story, key numbers, values, timeline, call to action |
| `contact.html` | Contact page: message form with validation, contact details, FAQ |
| `product.html` | Product page template. `product.html?id=ceremonial` shows that product |
| `css/style.css` | Styling. Brand colours are CSS variables at the top |
| `js/products.js` | **The catalogue:** names, sizes and prices, descriptions, taste profile, details, how-to steps |
| `js/cart.js` | Shared by both pages: cart drawer, free-shipping bar, mobile menu, newsletter form, product cards |
| `js/main.js` | Home page grid and filters |
| `js/contact.js` | Contact form: checks name, email and message, shows a thank-you message |
| `js/product.js` | Fills the product page: size picker, quantity, add to cart, details, related products, sticky buy bar |
| `assets/*.svg` | All graphics: logo, hero bowl and whisk, tea-field landscape, four product illustrations, wave pattern |

## Customising
- **Products and prices:** edit `PRODUCTS` in `js/products.js`. Adding an entry there automatically
  adds it to the home grid and gives it its own page at `product.html?id=<its id>`.
- **Sizes:** each product's `options` list (label + price). The first one is the default.
- **Free-shipping threshold:** `FREE_SHIP` in `js/products.js`.
- **Brand name:** search for "Kumo Matcha" in `index.html`.

## Before selling for real
- **Checkout** is a demo. Connect a payment provider (Stripe Checkout, Shopify Buy Button, Snipcart…) at the `TODO` in `js/cart.js`.
- **Newsletter** form: connect your mailing-list provider at the other `TODO`.
- **Contact form** doesn't send anything yet. Connect a form service (Formspree, Netlify Forms…) at the `TODO` in `js/contact.js`.
- **Contact details** (`hello@kumomatcha.example`, social handles, hours) and the FAQ answers are placeholders. Put in your real ones.
- Reviews, ratings and stats (on the home and product pages) are placeholders. Replace them with real ones.
- The About page story, timeline years, numbers and promises (lab results, tin returns) are placeholders too. Rewrite them with your real story.
