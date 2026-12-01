// Product catalogue shared by the home page and the product pages.
// Each product can have several size options; the first one is the default.

const PRODUCTS = [
  {
    id: 'ceremonial', name: 'Ceremonial Grade', type: 'tea', badge: 'Bestseller',
    img: 'assets/tin-ceremonial.svg', bg: '#e3ecc9',
    options: [{ label: '30 g tin', price: 34 }, { label: '100 g refill', price: 98 }],
    rating: 4.9, reviews: 1284,
    notes: ['Umami', 'Sweet', 'Creamy'],
    desc: 'First-harvest leaves for whisking straight. Vivid green and silky.',
    long: 'Our finest matcha, made only from the youngest first-flush leaves of the spring harvest. After 28 days under shade, the leaves are steamed, de-veined and slowly ground on granite mills. Whisked with warm water it turns a bright jade green, with a thick, sweet foam and a long, savoury finish with no bitterness.',
    taste: { Sweetness: 5, Umami: 5, Bitterness: 1 },
    facts: { Origin: 'Uji, Kyoto', Harvest: 'First flush, spring 2026', Cultivars: 'Okumidori, Samidori', Best: 'Usucha, koicha', Servings: '≈15 per 30 g' },
    howto: ['Sift 2 g (2 scoops) into a warm bowl.', 'Add 70 ml of water at 75–80 °C.', 'Whisk in a quick "M" motion for 20 seconds until frothy.'],
  },
  {
    id: 'daily', name: 'Daily Matcha', type: 'tea',
    img: 'assets/pouch-daily.svg', bg: '#f3ead4',
    options: [{ label: '100 g pouch', price: 26 }, { label: '250 g pouch', price: 58 }],
    rating: 4.8, reviews: 612,
    notes: ['Bright', 'Grassy'],
    desc: 'Smooth everyday matcha for lattes, smoothies and baking.',
    long: 'A second-harvest matcha with a bolder, grassier character that stands up to milk, ice and sugar. Still shade-grown and stone-ground, so it mixes smoothly and keeps its colour in lattes, smoothies and baking.',
    taste: { Sweetness: 3, Umami: 3, Bitterness: 2 },
    facts: { Origin: 'Uji, Kyoto', Harvest: 'Second flush, summer 2026', Cultivars: 'Yabukita', Best: 'Lattes, smoothies, baking', Servings: '≈50 per 100 g' },
    howto: ['Whisk 2 g with 30 ml of warm water into a smooth paste.', 'Pour over ice and 200 ml of your favourite milk.', 'Sweeten to taste with honey or syrup.'],
  },
  {
    id: 'kit', name: 'Starter Ritual Kit', type: 'kit', badge: 'Gift',
    img: 'assets/kit-starter.svg', bg: '#f7e2d8',
    options: [{ label: 'Complete kit', price: 68 }],
    rating: 5.0, reviews: 347,
    notes: ['Everything included'],
    desc: 'A handmade bowl, bamboo whisk, scoop and a tin of ceremonial matcha.',
    long: 'Everything you need to make your first bowl, in a gift box. Includes a handmade ceramic chawan in sakura glaze, a 100-prong bamboo chasen, a bamboo chashaku scoop, a whisk stand and a 30 g tin of our Ceremonial Grade matcha, plus a printed guide.',
    taste: null,
    facts: { 'In the box': 'Bowl, whisk, scoop, whisk stand, 30 g matcha', Bowl: 'Handmade ceramic, ≈420 ml', Whisk: '100-prong bamboo', Gift: 'Gift box and card included' },
    howto: ['Soak the whisk in warm water for 1 minute before use.', 'Follow the printed guide for your first bowl.', 'Rinse the whisk after use and dry it on its stand.'],
  },
  {
    id: 'latte', name: 'Latte Blend', type: 'tea', badge: 'New',
    img: 'assets/latte-blend.svg', bg: '#e8efd9',
    options: [{ label: '120 g pouch', price: 22 }, { label: '300 g pouch', price: 48 }],
    rating: 4.7, reviews: 158,
    notes: ['Lightly sweet', 'Iced or hot'],
    desc: 'Matcha with a touch of cane sugar. Just add milk and shake.',
    long: 'Our daily matcha blended with a little organic cane sugar so it dissolves easily. No whisk needed: shake it with cold milk in a jar, or stir it into hot milk for a cosy latte in seconds.',
    taste: { Sweetness: 4, Umami: 2, Bitterness: 1 },
    facts: { Ingredients: 'Organic matcha (70%), organic cane sugar (30%)', Origin: 'Uji, Kyoto', Best: 'Iced and hot lattes', Servings: '≈30 per 120 g' },
    howto: ['Add 2 teaspoons (4 g) to a jar.', 'Pour in 250 ml of cold milk.', 'Close, shake for 10 seconds and pour over ice.'],
  },
];

const FREE_SHIP = 50;
const money = (n) => '$' + n.toFixed(2);
const productUrl = (p) => `product.html?id=${encodeURIComponent(p.id)}`;
const findProduct = (id) => PRODUCTS.find((p) => p.id === id);
