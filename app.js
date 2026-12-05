// Thandai & Co. — Interactive Storefront Logic

const HERO_FLAVORS = {
  mango: {
    id: 'ratnagiri-alphonso',
    title: 'Ratnagiri Alphonso',
    sub: '500ml Artisanal Tub',
    price: 349,
    ctaText: 'Order Tub — ₹349',
    highlightColor: '#FF9F1C',
    bgGradient: 'radial-gradient(circle at 80% 35%, rgba(255, 159, 28, 0.20), rgba(255, 253, 247, 1) 62%)',
    glowClass: 'bg-mango/25',
    image: 'assets/alphonso-mango.jpg',
    garnishes: [
      { icon: '🥭', label: 'Ratnagiri Pulp' },
      { icon: '✨', label: 'Kashmiri Kesar' },
      { icon: '❄️', label: '-18°C Chilled' },
    ],
  },
  rose: {
    id: 'rose-gulkand',
    title: 'Rose Gulkand',
    sub: '500ml Artisanal Tub',
    price: 369,
    ctaText: 'Order Tub — ₹369',
    highlightColor: '#D81B60',
    bgGradient: 'radial-gradient(circle at 80% 35%, rgba(216, 27, 96, 0.16), rgba(255, 253, 247, 1) 62%)',
    glowClass: 'bg-rose/25',
    image: 'assets/rose-gulkand.jpg',
    garnishes: [
      { icon: '🌹', label: 'Damascus Petals' },
      { icon: '🍯', label: 'Sun-Cooked Gulkand' },
      { icon: '💚', label: 'Roasted Pistachio' },
    ],
  },
  kaapi: {
    id: 'filter-kaapi',
    title: 'Madras Filter Kaapi',
    sub: '500ml Artisanal Tub',
    price: 349,
    ctaText: 'Order Tub — ₹349',
    highlightColor: '#6F4E37',
    bgGradient: 'radial-gradient(circle at 80% 35%, rgba(111, 78, 55, 0.18), rgba(255, 253, 247, 1) 62%)',
    glowClass: 'bg-cacao/20',
    image: 'assets/filter-kaapi.jpg',
    garnishes: [
      { icon: '☕', label: 'Chikmagalur Roast' },
      { icon: '🥛', label: 'A2 Gir Cow Milk' },
      { icon: '🍫', label: 'Dark Cocoa Dust' },
    ],
  },
};

const PRODUCTS = [
  {
    id: 'ratnagiri-alphonso',
    name: 'Ratnagiri Alphonso Ice Cream',
    notes: 'Real Mango Pulp • No Artificial Essence',
    badge: 'Bestseller',
    badgeStyle: 'bg-mango text-cacao',
    categories: ['Indian Ice Cream', 'Fruit & Sorbet', '100% Eggless'],
    image: 'assets/alphonso-mango.jpg',
    eggless: true,
    story: 'Churned With 45% Single-Origin Ratnagiri Hapus Mango Pulp, A Pinch Of Pampore Saffron, And Slow-Simmered A2 Cream.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 120 },
      { label: '500ml Tub', short: '500ml', price: 349 },
    ],
  },
  {
    id: 'rose-gulkand',
    name: 'Pushkar Rose Gulkand Ice Cream',
    notes: 'Damascus Petals • Sun-Cured Gulkand',
    badge: 'Bestseller',
    badgeStyle: 'bg-rose text-white',
    categories: ['Indian Ice Cream', 'Desi Classics', '100% Eggless'],
    image: 'assets/rose-gulkand.jpg',
    eggless: true,
    story: 'Fragrant Pushkar Rose Petal Preserve Folded Into Velvety Malai Ice Cream With Toasted Green Pistachio Slivers.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 125 },
      { label: '500ml Tub', short: '500ml', price: 369 },
    ],
  },
  {
    id: 'filter-kaapi',
    name: 'Madras Filter Kaapi Ice Cream',
    notes: '80:20 Chikmagalur Decoction • Jaggery Swirl',
    badge: '100% Eggless',
    badgeStyle: 'bg-pistachio/15 text-pistachio border border-pistachio/30',
    categories: ['Indian Ice Cream', 'Desi Classics', '100% Eggless'],
    image: 'assets/filter-kaapi.jpg',
    eggless: true,
    story: 'Freshly Brewed Brass-Filter Coffee Decoction Steeped In A2 Milk And Finished With Organic Palm Jaggery Caramel.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 120 },
      { label: '500ml Tub', short: '500ml', price: 349 },
    ],
  },
  {
    id: 'kesar-pistachio-ice-cream',
    name: 'Kesar Pistachio Indian Ice Cream',
    notes: 'Kashmiri Saffron • Crushed Green Pistachios',
    badge: 'Bestseller',
    badgeStyle: 'bg-mango text-cacao',
    categories: ['Indian Ice Cream', 'Desi Classics', '100% Eggless'],
    image: 'assets/kesar-pista-kulfi.jpg',
    eggless: true,
    story: 'Slow-Simmered A2 Milk & Heavy Cream Infused With Generous Strands Of Kashmiri Saffron, Cardamom, And Roasted Iranian Pistachios.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 125 },
      { label: '500ml Tub', short: '500ml', price: 359 },
    ],
  },
  {
    id: 'tender-coconut',
    name: 'Tender Coconut Malai Ice Cream',
    notes: 'Fresh Malai Chunks • Zero Added Essence',
    badge: 'Seasonal',
    badgeStyle: 'bg-pistachio text-white',
    categories: ['Indian Ice Cream', 'Fruit & Sorbet', '100% Eggless'],
    image: 'assets/tender-coconut.jpg',
    eggless: true,
    story: 'Delicate Coastal Tender Coconut Water & Soft Malai Ribbons Churned Into A Light, Cloud-Like Summer Scoop.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 120 },
      { label: '500ml Tub', short: '500ml', price: 339 },
    ],
  },
  {
    id: 'sugar-free-almond',
    name: 'Sugar-Free Roasted Almond Ice Cream',
    notes: 'Monk Fruit Sweetened • Keto-Friendly A2 Milk',
    badge: 'Sugar-Free',
    badgeStyle: 'bg-cacao text-cream',
    categories: ['Indian Ice Cream', 'Sugar-Free', 'Desi Classics', '100% Eggless'],
    image: 'assets/roasted-almond-malai.jpg',
    eggless: true,
    story: 'Zero Refined Sugar. Sweetened Gently With Himalayan Monk Fruit And Loaded With Slow-Roasted Mamra Almonds.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 140 },
      { label: '500ml Tub', short: '500ml', price: 399 },
    ],
  },
  {
    id: 'mahabaleshwar-strawberry',
    name: 'Mahabaleshwar Strawberry Ice Cream',
    notes: 'Crushed Farm Berries • Fresh A2 Cream Swirl',
    badge: 'Seasonal',
    badgeStyle: 'bg-rose text-white',
    categories: ['Indian Ice Cream', 'Fruit & Sorbet', '100% Eggless'],
    image: 'assets/strawberry-malai.jpg',
    eggless: true,
    story: 'Sun-Ripened Mahabaleshwar Strawberries Macerated In Raw Cane Sugar And Folded Into Velvety A2 Malai Ice Cream.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 125 },
      { label: '500ml Tub', short: '500ml', price: 359 },
    ],
  },
  {
    id: 'shahi-thandai-scoop',
    name: 'Kesar Badam Thandai Ice Cream',
    notes: 'Fennel, Black Pepper • Melon Seeds & Saffron',
    badge: 'Bestseller',
    badgeStyle: 'bg-mango text-cacao',
    categories: ['Indian Ice Cream', 'Desi Classics', '100% Eggless'],
    image: 'assets/roasted-almond-malai.jpg',
    eggless: true,
    story: 'Our Signature Banaras-Style Thandai Masala Stone-Ground With Almonds, Rose Petals, And Saffron In Chilled A2 Cream.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 130 },
      { label: '500ml Tub', short: '500ml', price: 379 },
    ],
  },
  {
    id: 'banarasi-paan',
    name: 'Banarasi Paan & Gulkand Ice Cream',
    notes: 'Calcutta Betel Leaf • Sweet Saunf & Gulkand',
    badge: 'Bestseller',
    badgeStyle: 'bg-pistachio text-white',
    categories: ['Indian Ice Cream', 'Desi Classics', '100% Eggless'],
    image: 'assets/kesar-pista-kulfi.jpg',
    eggless: true,
    story: 'Cooling Betel Leaves Blended With Roasted Fennel, Rose Petal Gulkand, And Cardamom.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 125 },
      { label: '500ml Tub', short: '500ml', price: 359 },
    ],
  },
  {
    id: 'nolen-gur-bengal',
    name: 'Nolen Gur (Bengal Date Palm) Ice Cream',
    notes: 'Winter Date Palm Jaggery • Caramelized Malai',
    badge: 'Seasonal',
    badgeStyle: 'bg-mango text-cacao',
    categories: ['Indian Ice Cream', 'Desi Classics', '100% Eggless'],
    image: 'assets/filter-kaapi.jpg',
    eggless: true,
    story: 'Authentic Smoky-Sweet Nolen Gur Harvested In Rural Bengal, Folded Into Slow-Churned A2 Cream.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 130 },
      { label: '500ml Tub', short: '500ml', price: 369 },
    ],
  },
  {
    id: 'sitaphal-cream',
    name: 'Fresh Sitaphal (Custard Apple) Ice Cream',
    notes: 'Hand-Deseeded Pulp • Pure A2 Malai',
    badge: 'Seasonal',
    badgeStyle: 'bg-pistachio/15 text-pistachio border border-pistachio/30',
    categories: ['Indian Ice Cream', 'Fruit & Sorbet', '100% Eggless'],
    image: 'assets/tender-coconut.jpg',
    eggless: true,
    story: 'Creamy, Grainy Hand-Scooped Sitaphal Pulp Folded Gently Into Chilled Sweet Cream.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 130 },
      { label: '500ml Tub', short: '500ml', price: 369 },
    ],
  },
  {
    id: 'malai-rabri-classic',
    name: 'Old Delhi Malai Rabri Ice Cream',
    notes: '8-Hour Reduced Milk • Green Cardamom',
    badge: '100% Eggless',
    badgeStyle: 'bg-pistachio/15 text-pistachio border border-pistachio/30',
    categories: ['Indian Ice Cream', 'Desi Classics', '100% Eggless'],
    image: 'assets/tender-coconut.jpg',
    eggless: true,
    story: 'Thick, Clotted Malai Rabri Layers Churned With Freshly Ground Elaichi And Crushed Pistachios.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 120 },
      { label: '500ml Tub', short: '500ml', price: 349 },
    ],
  },
  {
    id: 'kala-jamun-sorbet',
    name: 'Kala Jamun & Black Salt Sorbet',
    notes: 'Tangy Indian Blackberry • Pinch Of Kala Namak',
    badge: 'Seasonal',
    badgeStyle: 'bg-rose text-white',
    categories: ['Indian Ice Cream', 'Fruit & Sorbet', '100% Eggless'],
    image: 'assets/strawberry-malai.jpg',
    eggless: true,
    story: 'Dairy-Free, Intensely Purple Wild Jamun Sorbet Finished With A Nostalgic Pinch Of Himalayan Black Salt.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 120 },
      { label: '500ml Tub', short: '500ml', price: 339 },
    ],
  },
  {
    id: 'pink-guava-chilli',
    name: 'Allahabad Pink Guava & Chilli',
    notes: 'Sweet Pink Guava • Red Chilli-Salt Dust',
    badge: 'Bestseller',
    badgeStyle: 'bg-rose text-white',
    categories: ['Indian Ice Cream', 'Fruit & Sorbet', '100% Eggless'],
    image: 'assets/strawberry-malai.jpg',
    eggless: true,
    story: 'Juicy Allahabad Amrood Sorbet Paired With A Playful Street-Style Mirchi-Namak Kick.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 120 },
      { label: '500ml Tub', short: '500ml', price: 339 },
    ],
  },
  {
    id: 'rasmalai-tres-leches',
    name: 'Kolkata Rasmalai Ice Cream',
    notes: 'Saffron Milk Soak • Soft Chenna Chunks',
    badge: 'Bestseller',
    badgeStyle: 'bg-mango text-cacao',
    categories: ['Indian Ice Cream', 'Desi Classics', '100% Eggless'],
    image: 'assets/alphonso-mango.jpg',
    eggless: true,
    story: 'Delicate Rasmalai Soaked In Chilled Kesar-Elaichi Milk, Folded Into Rich Vanilla Malai Ice Cream.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 135 },
      { label: '500ml Tub', short: '500ml', price: 379 },
    ],
  },
  {
    id: 'motichoor-ladoo',
    name: 'Motichoor Ladoo Cream Ice Cream',
    notes: 'Ghee-Roasted Boondi • Cardamom & Saffron',
    badge: '100% Eggless',
    badgeStyle: 'bg-pistachio/15 text-pistachio border border-pistachio/30',
    categories: ['Indian Ice Cream', 'Desi Classics', '100% Eggless'],
    image: 'assets/alphonso-mango.jpg',
    eggless: true,
    story: 'Festive Melt-In-Mouth Motichoor Ladoo Crumbles Swirled Through Golden Saffron Cream.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 130 },
      { label: '500ml Tub', short: '500ml', price: 369 },
    ],
  },
  {
    id: 'mysore-pak-crunch',
    name: 'Mysore Pak Caramel Crunch',
    notes: 'Ghee Gram-Flour Fudge • Salted Butter Caramel',
    badge: '100% Eggless',
    badgeStyle: 'bg-mango text-cacao',
    categories: ['Indian Ice Cream', 'Desi Classics', '100% Eggless'],
    image: 'assets/roasted-almond-malai.jpg',
    eggless: true,
    story: 'Warm, Nutty Karnataka Mysore Pak Pieces Folded Into Caramelized A2 Milk Ice Cream.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 130 },
      { label: '500ml Tub', short: '500ml', price: 369 },
    ],
  },
  {
    id: 'anjeer-badam',
    name: 'Poona Anjeer & Roasted Badam',
    notes: 'Sun-Dried Figs • Honeyed Mamra Almonds',
    badge: '100% Eggless',
    badgeStyle: 'bg-pistachio/15 text-pistachio border border-pistachio/30',
    categories: ['Indian Ice Cream', 'Desi Classics', '100% Eggless'],
    image: 'assets/roasted-almond-malai.jpg',
    eggless: true,
    story: 'Chewy Sun-Dried Figs Simmered In Milk And Paired With Crunchy Roasted Almonds.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 130 },
      { label: '500ml Tub', short: '500ml', price: 369 },
    ],
  },
  {
    id: 'darjeeling-first-flush',
    name: 'Darjeeling First Flush Tea Ice Cream',
    notes: 'Single-Estate Muscatel Tea • Raw Wildflower Honey',
    badge: '100% Eggless',
    badgeStyle: 'bg-pistachio/15 text-pistachio border border-pistachio/30',
    categories: ['Indian Ice Cream', 'Desi Classics', '100% Eggless'],
    image: 'assets/kesar-pista-kulfi.jpg',
    eggless: true,
    story: 'Floral Spring-Harvest Darjeeling Tea Leaves Cold-Steeped In A2 Cream For 24 Hours.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 125 },
      { label: '500ml Tub', short: '500ml', price: 359 },
    ],
  },
  {
    id: 'masala-chai-biscuit',
    name: 'Mumbai Cutting Chai & Parle-G',
    notes: 'Ginger-Cardamom Tea • Caramelized Biscuit Crumble',
    badge: 'Bestseller',
    badgeStyle: 'bg-mango text-cacao',
    categories: ['Indian Ice Cream', 'Desi Classics', '100% Eggless'],
    image: 'assets/filter-kaapi.jpg',
    eggless: true,
    story: 'Spiced Assam Kadak Chai Steeped With Crushed Ginger And Swirled With Crunchy Glucose Biscuit Bits.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 120 },
      { label: '500ml Tub', short: '500ml', price: 349 },
    ],
  },
  {
    id: 'gondhoraj-lemon',
    name: 'Gondhoraj Lebu (King Lime) Sorbet',
    notes: 'Aromatic Bengal Lime • Mint Leaf Infusion',
    badge: 'Seasonal',
    badgeStyle: 'bg-pistachio text-white',
    categories: ['Indian Ice Cream', 'Fruit & Sorbet', '100% Eggless'],
    image: 'assets/tender-coconut.jpg',
    eggless: true,
    story: 'Zesty, Fragrant Gondhoraj Lime Juice And Zest Churned Into A Palate-Cleansing Sorbet.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 115 },
      { label: '500ml Tub', short: '500ml', price: 329 },
    ],
  },
  {
    id: 'chikoo-malai',
    name: 'Dahanu Chikoo Malai Ice Cream',
    notes: 'Caramel-Sweet Sapota • Fresh Farm Cream',
    badge: '100% Eggless',
    badgeStyle: 'bg-pistachio/15 text-pistachio border border-pistachio/30',
    categories: ['Indian Ice Cream', 'Fruit & Sorbet', '100% Eggless'],
    image: 'assets/roasted-almond-malai.jpg',
    eggless: true,
    story: 'Naturally Brown-Sugar Sweet Dahanu Chikoo Blended Into Silky Malai Ice Cream.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 120 },
      { label: '500ml Tub', short: '500ml', price: 339 },
    ],
  },
  {
    id: 'muzaffarpur-lychee',
    name: 'Muzaffarpur Shahi Lychee Ice Cream',
    notes: 'Juicy Lychee Pulp • Hint Of Rosewater',
    badge: 'Seasonal',
    badgeStyle: 'bg-rose text-white',
    categories: ['Indian Ice Cream', 'Fruit & Sorbet', '100% Eggless'],
    image: 'assets/rose-gulkand.jpg',
    eggless: true,
    story: 'Sweet, Floral Bihar Lychees Churned Into A Refreshing, Crystal-Smooth Summer Ice Cream.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 125 },
      { label: '500ml Tub', short: '500ml', price: 359 },
    ],
  },
  {
    id: 'kokum-jeera-sorbet',
    name: 'Konkan Kokum & Jeera Sorbet',
    notes: 'Tangy Kokum Berries • Roasted Cumin',
    badge: 'Seasonal',
    badgeStyle: 'bg-rose text-white',
    categories: ['Indian Ice Cream', 'Fruit & Sorbet', '100% Eggless'],
    image: 'assets/strawberry-malai.jpg',
    eggless: true,
    story: 'Inspired By Coastal Solkadhi & Kokum Sharbat—Tangy, Ruby-Red, And Ultra-Refreshing.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 115 },
      { label: '500ml Tub', short: '500ml', price: 329 },
    ],
  },
  {
    id: 'kashmiri-kahwa',
    name: 'Kashmiri Kahwa & Almond Ice Cream',
    notes: 'Green Tea, Cinnamon • Saffron & Almond Slivers',
    badge: '100% Eggless',
    badgeStyle: 'bg-pistachio/15 text-pistachio border border-pistachio/30',
    categories: ['Indian Ice Cream', 'Desi Classics', '100% Eggless'],
    image: 'assets/kesar-pista-kulfi.jpg',
    eggless: true,
    story: 'Aromatic Kahwa Spices Steeped In Milk With Saffron Strands And Toasted Kashmiri Almonds.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 130 },
      { label: '500ml Tub', short: '500ml', price: 369 },
    ],
  },
  {
    id: 'gulab-jamun-cream',
    name: 'Warm Gulab Jamun Ice Cream',
    notes: 'Cardamom Khoya Jamun • Rose-Sugar Syrup',
    badge: 'Bestseller',
    badgeStyle: 'bg-rose text-white',
    categories: ['Indian Ice Cream', 'Desi Classics', '100% Eggless'],
    image: 'assets/rose-gulkand.jpg',
    eggless: true,
    story: 'Bite-Sized Khoya Gulab Jamuns Folded Into Rose-Scented Sweet Cream.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 135 },
      { label: '500ml Tub', short: '500ml', price: 379 },
    ],
  },
  {
    id: 'dark-chocolate-jaggery',
    name: 'Idukki Cacao & Palm Jaggery',
    notes: '70% Kerala Dark Chocolate • Organic Jaggery',
    badge: '100% Eggless',
    badgeStyle: 'bg-cacao text-cream',
    categories: ['Indian Ice Cream', 'Desi Classics', '100% Eggless'],
    image: 'assets/filter-kaapi.jpg',
    eggless: true,
    story: 'Single-Origin Kerala Dark Chocolate Balanced With Mineral-Rich Palm Jaggery.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 135 },
      { label: '500ml Tub', short: '500ml', price: 379 },
    ],
  },
  {
    id: 'malabar-vanilla-bean',
    name: 'Malabar Vanilla Bean Ice Cream',
    notes: 'Hand-Cured Kerala Pods • Rich A2 Cream',
    badge: '100% Eggless',
    badgeStyle: 'bg-pistachio/15 text-pistachio border border-pistachio/30',
    categories: ['Indian Ice Cream', 'Desi Classics', '100% Eggless'],
    image: 'assets/tender-coconut.jpg',
    eggless: true,
    story: 'Speckled With Real Malabar Vanilla Bean Caviar For A Pure, Timeless Scoop.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 120 },
      { label: '500ml Tub', short: '500ml', price: 339 },
    ],
  },
  {
    id: 'sugar-free-kesar-pista',
    name: 'Sugar-Free Kesar Pista Ice Cream',
    notes: 'Zero Added Sugar • Stevia & Monk Fruit',
    badge: 'Sugar-Free',
    badgeStyle: 'bg-cacao text-cream',
    categories: ['Indian Ice Cream', 'Sugar-Free', '100% Eggless'],
    image: 'assets/kesar-pista-kulfi.jpg',
    eggless: true,
    story: 'Full-Bodied Saffron Pistachio Ice Cream Crafted With Zero Glycemic Spike.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 135 },
      { label: '500ml Tub', short: '500ml', price: 389 },
    ],
  },
  {
    id: 'sugar-free-alphonso',
    name: 'Sugar-Free Alphonso Mango Ice Cream',
    notes: '100% Fruit Sweetness • No Refined Sugar',
    badge: 'Sugar-Free',
    badgeStyle: 'bg-cacao text-cream',
    categories: ['Indian Ice Cream', 'Sugar-Free', 'Fruit & Sorbet', '100% Eggless'],
    image: 'assets/alphonso-mango.jpg',
    eggless: true,
    story: 'Pure Ratnagiri Alphonso Mango Sweetness Balanced With Creamy A2 Milk And Zero Added Cane Sugar.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 135 },
      { label: '500ml Tub', short: '500ml', price: 389 },
    ],
  },
  {
    id: 'sugar-free-dark-choco',
    name: 'Sugar-Free 70% Cacao Ice Cream',
    notes: 'Zero Sugar • Keto-Friendly Dark Chocolate',
    badge: 'Sugar-Free',
    badgeStyle: 'bg-cacao text-cream',
    categories: ['Indian Ice Cream', 'Sugar-Free', '100% Eggless'],
    image: 'assets/filter-kaapi.jpg',
    eggless: true,
    story: 'Velvety Dark Chocolate Ice Cream Sweetened Naturally With Monk Fruit Extract.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 140 },
      { label: '500ml Tub', short: '500ml', price: 399 },
    ],
  },
  {
    id: 'sugar-free-rose-malai',
    name: 'Sugar-Free Rose Malai Ice Cream',
    notes: 'Zero Added Sugar • Damascus Rose Petals',
    badge: 'Sugar-Free',
    badgeStyle: 'bg-cacao text-cream',
    categories: ['Indian Ice Cream', 'Sugar-Free', '100% Eggless'],
    image: 'assets/rose-gulkand.jpg',
    eggless: true,
    story: 'Fragrant Rosewater And Malai Churned Without Refined Sugar For Guilt-Free Summer Indulgence.',
    sizes: [
      { label: '125ml Cup', short: '125ml', price: 135 },
      { label: '500ml Tub', short: '500ml', price: 389 },
    ],
  },
  {
    id: 'shahi-kesar-pista-kulfi-stick',
    name: 'Shahi Kesar Pista Kulfi Stick',
    notes: 'Stone-Ground Rabri • Iranian Pistachios On Stick',
    badge: 'Bestseller',
    badgeStyle: 'bg-mango text-cacao',
    categories: ['Kulfi Sticks', 'Desi Classics', '100% Eggless'],
    image: 'assets/kesar-pista-kulfi.jpg',
    eggless: true,
    story: 'Slow-Reduced For 8 Hours In Brass Kadhais, Hand-Poured Into Matka Moulds And Rolled In Crushed Green Pistachios.',
    sizes: [
      { label: '1 Stick (80ml)', short: '1 Stick', price: 95 },
      { label: 'Pack of 4', short: '4 Sticks', price: 349 },
    ],
  },
  {
    id: 'alphonso-mango-kulfi-stick',
    name: 'Alphonso Mango Matka Kulfi Stick',
    notes: 'Ratnagiri Mango Rabri • Beechwood Stick',
    badge: 'Seasonal',
    badgeStyle: 'bg-mango text-cacao',
    categories: ['Kulfi Sticks', 'Fruit & Sorbet', '100% Eggless'],
    image: 'assets/alphonso-mango.jpg',
    eggless: true,
    story: 'Our Signature Slow-Simmered Malai Kulfi Swirled With Fresh Ratnagiri Alphonso Mango Puree On A Wooden Stick.',
    sizes: [
      { label: '1 Stick (80ml)', short: '1 Stick', price: 99 },
      { label: 'Pack of 4', short: '4 Sticks', price: 369 },
    ],
  },
  {
    id: 'rose-gulkand-kulfi-stick',
    name: 'Rose Gulkand Malai Kulfi Stick',
    notes: 'Damascus Rose Petals • Pistachio Crusted Stick',
    badge: '100% Eggless',
    badgeStyle: 'bg-rose text-white',
    categories: ['Kulfi Sticks', 'Desi Classics', '100% Eggless'],
    image: 'assets/rose-gulkand.jpg',
    eggless: true,
    story: 'Velvety Stone-Ground Malai Kulfi Infused With Pushkar Rose Gulkand And Toasted Pistachio Slivers.',
    sizes: [
      { label: '1 Stick (80ml)', short: '1 Stick', price: 99 },
      { label: 'Pack of 4', short: '4 Sticks', price: 369 },
    ],
  },
  {
    id: 'sugar-free-almond-kulfi-stick',
    name: 'Sugar-Free Roasted Almond Kulfi Stick',
    notes: 'Monk Fruit Sweetened • Roasted Mamra Almonds',
    badge: 'Sugar-Free',
    badgeStyle: 'bg-cacao text-cream',
    categories: ['Kulfi Sticks', 'Sugar-Free', '100% Eggless'],
    image: 'assets/roasted-almond-malai.jpg',
    eggless: true,
    story: 'Zero Refined Sugar Traditional Malai Kulfi Stick Loaded With Slow-Roasted Almonds.',
    sizes: [
      { label: '1 Stick (80ml)', short: '1 Stick', price: 110 },
      { label: 'Pack of 4', short: '4 Sticks', price: 399 },
    ],
  },
];

const FIESTA_FLAVORS = [
  { id: 'ratnagiri-alphonso', name: 'Ratnagiri Alphonso', price: 120, image: 'assets/alphonso-mango.jpg', tag: '🥭 Mango' },
  { id: 'rose-gulkand', name: 'Rose Gulkand', price: 125, image: 'assets/rose-gulkand.jpg', tag: '🌹 Rose' },
  { id: 'filter-kaapi', name: 'Filter Kaapi', price: 120, image: 'assets/filter-kaapi.jpg', tag: '☕ Coffee' },
  { id: 'tender-coconut', name: 'Tender Coconut', price: 120, image: 'assets/tender-coconut.jpg', tag: '🥥 Coconut' },
  { id: 'roasted-almond', name: 'Roasted Almond', price: 140, image: 'assets/roasted-almond-malai.jpg', tag: '🌰 Sugar-Free' },
  { id: 'mahabaleshwar-strawberry', name: 'Strawberry Malai', price: 125, image: 'assets/strawberry-malai.jpg', tag: '🍓 Berry' },
];

// App State
let savedWishlistIds = [];
try {
  const rawWishlist = localStorage.getItem('thandai_wishlist');
  if (rawWishlist) savedWishlistIds = JSON.parse(rawWishlist) || [];
} catch (_) {
  savedWishlistIds = [];
}

const state = {
  activeHero: 'mango',
  activeFilter: 'All Flavors',
  selectedSizes: {}, // productId -> sizeIndex (default 1 for 500ml Tub)
  cart: [], // { key, id, name, sizeLabel, price, image, qty }
  wishlist: new Set(Array.isArray(savedWishlistIds) ? savedWishlistIds : []),
  fiestaBox: [], // array of up to 4 fiesta flavor objects
  wishlistOnly: false,
  searchQuery: '',
};

// Initialize default selected size to index 1 (500ml Tub / Pack of 4)
PRODUCTS.forEach((p) => {
  state.selectedSizes[p.id] = 1;
});

// DOM Elements
const heroSection = document.getElementById('hero-section');
const heroHighlight = document.getElementById('hero-highlight');
const heroGlow = document.getElementById('hero-glow');
const heroImage = document.getElementById('hero-image');
const heroCardTitle = document.getElementById('hero-card-title');
const heroCardSub = document.getElementById('hero-card-sub');
const heroCtaBtn = document.getElementById('hero-cta-btn');
const heroCtaText = document.getElementById('hero-cta-text');
const garnishEls = [
  document.getElementById('garnish-1'),
  document.getElementById('garnish-2'),
  document.getElementById('garnish-3'),
];

const productGrid = document.getElementById('product-grid');
const flavorSearchInput = document.getElementById('flavor-search-input');
const flavorSearchClear = document.getElementById('flavor-search-clear');
const fiestaPickerGrid = document.getElementById('fiesta-picker-grid');
const fiestaSlotsEl = document.getElementById('fiesta-slots');
const fiestaProgressText = document.getElementById('fiesta-progress-text');
const fiestaProgressBar = document.getElementById('fiesta-progress-bar');
const fiestaOriginalPrice = document.getElementById('fiesta-original-price');
const fiestaFinalPrice = document.getElementById('fiesta-final-price');
const fiestaAddBtn = document.getElementById('fiesta-add-btn');

const cartOverlay = document.getElementById('cart-drawer-overlay');
const cartBackdrop = document.getElementById('cart-backdrop');
const cartPanel = document.getElementById('cart-panel');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartCountBadge = document.getElementById('cart-count-badge');
const cartSubtotalEl = document.getElementById('cart-subtotal');
const cartDiscountRowEl = document.getElementById('cart-discount-row');
const cartDiscountAmountEl = document.getElementById('cart-discount-amount');
const cartDeliveryFeeEl = document.getElementById('cart-delivery-fee');
const cartTotalEl = document.getElementById('cart-total');
const freeDeliveryText = document.getElementById('free-delivery-text');
const freeDeliveryBar = document.getElementById('free-delivery-bar');
const checkoutBtn = document.getElementById('checkout-btn');

const wishlistBtn = document.getElementById('wishlist-btn');
const wishlistCount = document.getElementById('wishlist-count');
const wishlistModal = document.getElementById('wishlist-modal');
const wishlistCloseBtn = document.getElementById('wishlist-close');
const wishlistGrid = document.getElementById('wishlist-grid');
const wishlistSectionCount = document.getElementById('wishlist-section-count');
const wishlistClearBtn = document.getElementById('wishlist-clear-btn');

const quickviewModal = document.getElementById('quickview-modal');
const quickviewContent = document.getElementById('quickview-content');

const pincodeBtn = document.getElementById('pincode-btn');
const pincodeModal = document.getElementById('pincode-modal');
const pincodeLabel = document.getElementById('pincode-label');

// Toast helper
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  toastMsg.textContent = msg;
  toast.classList.remove('hidden');
  toast.classList.add('flex');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
    toast.classList.remove('flex');
  }, 2400);
}

// 1. Hero Interactive Flavor Switcher
function setHeroFlavor(key) {
  const flavor = HERO_FLAVORS[key];
  if (!flavor) return;
  state.activeHero = key;

  heroSection.style.background = flavor.bgGradient;
  heroHighlight.style.color = flavor.highlightColor;
  heroImage.style.opacity = '0.4';
  setTimeout(() => {
    heroImage.src = flavor.image;
    heroImage.alt = flavor.title;
    heroImage.style.opacity = '1';
  }, 160);

  heroCardTitle.textContent = flavor.title;
  heroCardSub.textContent = flavor.sub;
  heroCtaText.textContent = flavor.ctaText;

  // Update glow
  heroGlow.className = `absolute w-64 h-64 sm:w-96 sm:h-96 rounded-full blur-3xl transition-colors duration-500 ${flavor.glowClass}`;

  // Update garnishes
  flavor.garnishes.forEach((g, idx) => {
    if (garnishEls[idx]) {
      garnishEls[idx].innerHTML = `<span class="text-base sm:text-xl">${g.icon}</span><span class="text-[11px] sm:text-xs text-cacao/80">${g.label}</span>`;
    }
  });

  // Update pills
  document.querySelectorAll('.hero-pill').forEach((btn) => {
    const isMatch = btn.dataset.heroFlavor === key;
    if (isMatch) {
      btn.className = 'hero-pill active inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold border transition-all bg-cacao text-cream border-cacao shadow-warm';
    } else {
      btn.className = 'hero-pill inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold border transition-all bg-white text-cacao border-cacao/12 hover:border-cacao/40';
    }
  });
}

document.querySelectorAll('.hero-pill').forEach((btn) => {
  btn.addEventListener('click', () => setHeroFlavor(btn.dataset.heroFlavor));
});

heroCtaBtn.addEventListener('click', () => {
  const heroFlavor = HERO_FLAVORS[state.activeHero];
  const product = PRODUCTS.find((p) => p.id === heroFlavor.id);
  if (product) {
    const size = product.sizes[1];
    addToCart(product.id, product.name, size.short, size.price, product.image);
    openCartDrawer();
  }
});

// 2. Category & Dietary Filter Bar
function setFilter(filterName) {
  state.activeFilter = filterName;
  state.wishlistOnly = false;
  document.querySelectorAll('.filter-pill').forEach((btn) => {
    const active = btn.dataset.filter === filterName;
    const isEggless = btn.dataset.filter === '100% Eggless';
    const isOffer = btn.dataset.filter === 'Today Offer';
    if (active) {
      btn.className = isEggless
        ? 'filter-pill active shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold bg-pistachio text-white border border-pistachio transition-all shadow-warm'
        : isOffer
          ? 'filter-pill active shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-bold bg-rose text-white border border-rose transition-all shadow-warm'
          : 'filter-pill active shrink-0 px-4 py-2.5 rounded-full text-sm font-bold bg-cacao text-cream border border-cacao transition-all shadow-warm';
    } else {
      btn.className = isEggless
        ? 'filter-pill shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold bg-white text-pistachio border border-pistachio/30 hover:bg-pistachio/5 transition-all'
        : isOffer
          ? 'filter-pill shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-bold bg-white text-rose border border-rose/30 hover:bg-rose/5 transition-all'
          : 'filter-pill shrink-0 px-4 py-2.5 rounded-full text-sm font-bold bg-white text-cacao border border-cacao/12 hover:border-cacao/40 transition-all';
    }
  });
  renderProducts();
}

window.resetFlavorFilters = function () {
  state.searchQuery = '';
  if (flavorSearchInput) flavorSearchInput.value = '';
  if (flavorSearchClear) flavorSearchClear.classList.add('hidden');
  setFilter('All Flavors');
};

document.querySelectorAll('.filter-pill').forEach((btn) => {
  btn.addEventListener('click', () => setFilter(btn.dataset.filter));
});

// Navbar quick filter links (All Flavors / Today Offer)
document.querySelectorAll('[data-nav-filter]').forEach((link) => {
  link.addEventListener('click', () => {
    if (link.dataset.navFilter === 'All Flavors') {
      window.resetFlavorFilters();
    } else {
      setFilter(link.dataset.navFilter);
    }
  });
});

// Product Search Field
if (flavorSearchInput) {
  flavorSearchInput.addEventListener('input', () => {
    state.searchQuery = flavorSearchInput.value.trim().toLowerCase();
    if (flavorSearchClear) {
      const hasQuery = state.searchQuery.length > 0;
      flavorSearchClear.classList.toggle('hidden', !hasQuery);
      flavorSearchClear.classList.toggle('flex', hasQuery);
    }
    renderProducts(false);
  });
}

if (flavorSearchClear && flavorSearchInput) {
  flavorSearchClear.addEventListener('click', () => {
    flavorSearchInput.value = '';
    state.searchQuery = '';
    flavorSearchClear.classList.add('hidden');
    flavorSearchClear.classList.remove('flex');
    flavorSearchInput.focus();
    renderProducts(true);
  });
}

// 3. Product Grid Rendering & Interactions
function getCartItem(productId, sizeShort) {
  const key = `${productId}__${sizeShort}`;
  return state.cart.find((item) => item.key === key);
}

function renderProducts(animateGrid = true) {
  let filtered = PRODUCTS;
  if (state.wishlistOnly) {
    filtered = PRODUCTS.filter((p) => state.wishlist.has(p.id));
  } else if (state.activeFilter === 'Today Offer') {
    filtered = PRODUCTS.filter((p) => p.categories.includes('Today Offer') || p.badge === 'Bestseller');
  } else if (!['All Flavors', 'All Flavours', 'All Ice Cream'].includes(state.activeFilter)) {
    filtered = PRODUCTS.filter((p) => p.categories.includes(state.activeFilter));
  }

  if (state.searchQuery) {
    filtered = filtered.filter((p) => {
      const haystack = `${p.name} ${p.notes} ${p.story || ''} ${p.badge} ${p.categories.join(' ')}`.toLowerCase();
      return haystack.includes(state.searchQuery);
    });
  }

  const prevScrollLeft = animateGrid ? 0 : productGrid.scrollLeft;

  if (filtered.length === 0) {
    productGrid.innerHTML = `
      <div class="w-full shrink-0 sm:col-span-full text-center py-14 bg-white rounded-3xl border border-cacao/10 shadow-warm animate-pop">
        <p class="font-display font-bold text-xl text-cacao">No flavors match this view yet.</p>
        <button type="button" onclick="resetFlavorFilters()" class="mt-4 px-5 py-2.5 rounded-full bg-mango text-cacao text-sm font-bold">Show All Flavors</button>
      </div>`;
    updateProductSliderControls(0);
    return;
  }

  productGrid.innerHTML = filtered
    .map((product, idx) => {
      const sizeIdx = state.selectedSizes[product.id] ?? 1;
      const activeSize = product.sizes[sizeIdx];
      const cartItem = getCartItem(product.id, activeSize.short);
      const isWishlisted = state.wishlist.has(product.id);
      const enterClass = animateGrid ? 'is-entering' : '';
      const enterStyle = animateGrid ? `style="--card-index: ${idx};"` : '';

      return `
      <article ${enterStyle} class="product-card ${enterClass} w-full shrink-0 snap-center sm:w-auto sm:shrink bg-white rounded-[1.75rem] p-3.5 sm:p-4 shadow-warm border border-cacao/8 flex flex-col justify-between min-w-0">
        <div class="min-w-0">
          <!-- Top Image Area (Click to open Product Pop-up) -->
          <div onclick="openQuickView('${product.id}')" class="product-image-wrap relative rounded-2xl bg-cream overflow-hidden aspect-square mb-4 flex items-center justify-center cursor-pointer">
            <!-- Top-Left Badge -->
            <span class="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold ${product.badgeStyle}">
              ${product.badge === '100% Eggless' ? '<span class="w-2 h-2 rounded-full bg-pistachio inline-block"></span>' : ''}
              ${product.badge}
            </span>

            <!-- Top-Right Wishlist Button -->
            <button type="button" onclick="event.stopPropagation(); toggleWishlist('${product.id}')" aria-label="Toggle wishlist for ${product.name}" class="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur border border-cacao/10 flex items-center justify-center transition-colors ${isWishlisted ? 'text-rose wishlist-active-pop' : 'text-cacao/50 hover:text-rose'}">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"/>
              </svg>
            </button>

            <img src="${product.image}" alt="${product.name}" class="product-visual w-full h-full object-cover" loading="lazy" />

            <!-- Quick View Hover Pill -->
            <span class="product-quick-hint absolute bottom-3 left-1/2 -translate-x-1/2 z-10 px-3 py-1 rounded-full bg-cacao/90 backdrop-blur text-cream text-[11px] font-bold tracking-wide shadow-warm pointer-events-none">
              Quick View
            </span>
          </div>

          <!-- Title & Notes -->
          <div class="flex items-start justify-between gap-2">
            <h3 onclick="openQuickView('${product.id}')" class="font-display font-bold text-lg text-cacao leading-snug cursor-pointer hover:text-rose transition-colors">${product.name}</h3>
            <span class="w-3.5 h-3.5 mt-1 shrink-0 rounded-sm border border-pistachio flex items-center justify-center" title="100% Eggless">
              <span class="w-1.5 h-1.5 rounded-full bg-pistachio"></span>
            </span>
          </div>
          <p class="text-xs text-cacao/60 mt-1">${product.notes}</p>

          <!-- Size Selector Pills -->
          <div class="grid grid-cols-2 gap-2 mt-4">
            ${product.sizes
          .map(
            (sz, idx) => `
              <button type="button" onclick="selectSize('${product.id}', ${idx})" class="min-w-0 px-2 sm:px-2.5 py-2 rounded-xl text-[11px] font-bold border text-center transition-all ${idx === sizeIdx
                ? 'bg-mango/15 border-mango text-cacao'
                : 'bg-cream/60 border-cacao/10 text-cacao/70 hover:border-cacao/30'
              }">
                ${sz.label} (₹${sz.price})
              </button>`
          )
          .join('')}
          </div>
        </div>

        <!-- Price & Action Row -->
        <div class="mt-4 pt-3 border-t border-cacao/8 flex items-center justify-between gap-2">
          <div>
            <span class="text-[10px] uppercase tracking-wider font-bold text-cacao/45 block">${activeSize.short}</span>
            <span class="font-display font-extrabold text-xl text-cacao">₹${activeSize.price}</span>
          </div>

          <div class="flex items-center gap-2">
            ${cartItem
          ? `
              <div class="inline-flex items-center rounded-full bg-cacao text-cream h-10 px-1.5 gap-2 shadow-warm">
                <button type="button" onclick="updateCartQty('${cartItem.key}', -1)" class="w-7 h-7 rounded-full hover:bg-white/15 font-bold flex items-center justify-center">−</button>
                <span class="text-xs font-extrabold min-w-[16px] text-center">${cartItem.qty}</span>
                <button type="button" onclick="updateCartQty('${cartItem.key}', 1)" class="w-7 h-7 rounded-full hover:bg-white/15 font-bold flex items-center justify-center">+</button>
              </div>`
          : `
              <button type="button" onclick="addProductToCart('${product.id}')" class="h-10 px-4 rounded-full bg-cacao text-cream text-xs font-extrabold hover:bg-cacao/90 active:scale-95 transition-all shadow-warm">
                + Add to Cart
              </button>`
        }
          </div>
        </div>
      </article>`;
    })
    .join('');

  if (animateGrid) {
    productGrid.scrollTo({ left: 0, behavior: 'auto' });
  } else {
    productGrid.scrollLeft = prevScrollLeft;
  }
  updateProductSliderControls(filtered.length);
}

const productSliderControls = document.getElementById('product-slider-controls');
const productSliderPrev = document.getElementById('product-slider-prev');
const productSliderNext = document.getElementById('product-slider-next');
const productSliderCounter = document.getElementById('product-slider-counter');

function getSliderStepWidth() {
  const firstCard = productGrid.querySelector('.product-card');
  if (!firstCard) return productGrid.clientWidth;
  const gap = 16; // matches Tailwind gap-4 on mobile
  return firstCard.getBoundingClientRect().width + gap;
}

function updateProductSliderControls(totalCards) {
  if (!productSliderControls) return;
  const count = typeof totalCards === 'number'
    ? totalCards
    : productGrid.querySelectorAll('.product-card').length;

  if (count <= 1) {
    productSliderControls.classList.add('hidden');
    return;
  }
  productSliderControls.classList.remove('hidden');

  const step = getSliderStepWidth() || 1;
  const currentIndex = Math.min(count - 1, Math.max(0, Math.round(productGrid.scrollLeft / step)));

  if (productSliderCounter) {
    productSliderCounter.textContent = `${currentIndex + 1} / ${count}`;
  }
  if (productSliderPrev) {
    productSliderPrev.disabled = currentIndex <= 0;
  }
  if (productSliderNext) {
    productSliderNext.disabled = currentIndex >= count - 1;
  }
}

if (productSliderPrev && productSliderNext && productGrid) {
  productSliderPrev.addEventListener('click', () => {
    productGrid.scrollBy({ left: -getSliderStepWidth(), behavior: 'smooth' });
  });

  productSliderNext.addEventListener('click', () => {
    productGrid.scrollBy({ left: getSliderStepWidth(), behavior: 'smooth' });
  });

  let sliderScrollRaf = null;
  productGrid.addEventListener('scroll', () => {
    if (sliderScrollRaf) cancelAnimationFrame(sliderScrollRaf);
    sliderScrollRaf = requestAnimationFrame(() => updateProductSliderControls());
  }, { passive: true });

  window.addEventListener('resize', () => updateProductSliderControls());
}

window.selectSize = function (productId, sizeIdx) {
  state.selectedSizes[productId] = sizeIdx;
  renderProducts(false);
  renderWishlistSection();
};

window.addProductToCart = function (productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const sizeIdx = state.selectedSizes[productId] ?? 1;
  const sz = product.sizes[sizeIdx];
  addToCart(product.id, product.name, sz.short, sz.price, product.image);
};

function saveWishlist() {
  try {
    localStorage.setItem('thandai_wishlist', JSON.stringify(Array.from(state.wishlist)));
  } catch (_) { }
}

window.toggleWishlist = function (productId) {
  if (state.wishlist.has(productId)) {
    state.wishlist.delete(productId);
    showToast('Removed from wishlist');
  } else {
    state.wishlist.add(productId);
    showToast('Saved to wishlist ♥');
  }
  saveWishlist();
  updateWishlistBadge();
  renderWishlistSection();
  renderProducts(state.wishlistOnly);
};

function updateWishlistBadge() {
  const count = state.wishlist.size;
  const mobileWishlistCount = document.getElementById('mobile-wishlist-count');
  [wishlistCount, mobileWishlistCount].forEach((badge) => {
    if (!badge) return;
    if (count > 0) {
      badge.textContent = count;
      badge.classList.remove('hidden');
      badge.classList.add('flex');
    } else {
      badge.classList.add('hidden');
      badge.classList.remove('flex');
    }
  });
}

function renderWishlistSection() {
  if (!wishlistGrid) return;
  const savedProducts = PRODUCTS.filter((p) => state.wishlist.has(p.id));
  const count = savedProducts.length;

  if (wishlistSectionCount) {
    wishlistSectionCount.textContent = `${count} saved`;
  }
  if (wishlistClearBtn) {
    wishlistClearBtn.classList.toggle('hidden', count === 0);
  }

  if (count === 0) {
    wishlistGrid.innerHTML = `
      <div class="col-span-full text-center py-10 px-6 bg-white rounded-3xl border border-dashed border-cacao/15 shadow-warm">
        <div class="w-12 h-12 mx-auto rounded-full bg-rose/10 text-rose flex items-center justify-center text-xl mb-3">♡</div>
        <p class="font-display font-bold text-lg text-cacao">Your wishlist is empty</p>
        <p class="text-xs text-cacao/60 mt-1 max-w-sm mx-auto">Tap the heart icon on any flavor above to save your favorite scoops here.</p>
        <button type="button" onclick="closeWishlistModal(); document.getElementById('flavors').scrollIntoView({ behavior: 'smooth' })"
          class="mt-4 px-5 py-2.5 rounded-full bg-mango text-cacao text-xs font-extrabold shadow-warm hover:brightness-105 transition-all">
          Browse Flavors
        </button>
      </div>`;
    return;
  }

  wishlistGrid.innerHTML = savedProducts
    .map((product) => {
      const sizeIdx = state.selectedSizes[product.id] ?? 1;
      const activeSize = product.sizes[sizeIdx];
      return `
      <article class="bg-white rounded-3xl p-4 shadow-warm border border-cacao/8 flex flex-col justify-between min-w-0 animate-pop">
        <div>
          <div onclick="closeWishlistModal(); openQuickView('${product.id}')" class="relative rounded-2xl bg-cream overflow-hidden aspect-[4/3] mb-3 cursor-pointer">
            <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover hover:scale-105 transition-transform duration-300" loading="lazy" />
            <button type="button" onclick="event.stopPropagation(); toggleWishlist('${product.id}')" aria-label="Remove ${product.name} from wishlist"
              class="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/95 border border-cacao/10 text-rose flex items-center justify-center shadow-warm hover:bg-rose hover:text-white transition-colors">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"/>
              </svg>
            </button>
          </div>
          <h3 onclick="closeWishlistModal(); openQuickView('${product.id}')" class="font-display font-bold text-base text-cacao leading-snug cursor-pointer hover:text-rose transition-colors truncate">${product.name}</h3>
          <p class="text-xs text-cacao/60 mt-0.5 truncate">${product.notes}</p>
        </div>
        <div class="mt-3 pt-3 border-t border-cacao/8 flex items-center justify-between gap-2">
          <div>
            <span class="text-[10px] uppercase tracking-wider font-bold text-cacao/45 block">${activeSize.short}</span>
            <span class="font-display font-extrabold text-lg text-cacao">₹${activeSize.price}</span>
          </div>
          <button type="button" onclick="addProductToCart('${product.id}')"
            class="h-9 px-3.5 rounded-full bg-cacao text-cream text-xs font-extrabold hover:bg-cacao/90 active:scale-95 transition-all shadow-warm">
            + Add
          </button>
        </div>
      </article>`;
    })
    .join('');
}

if (wishlistClearBtn) {
  wishlistClearBtn.addEventListener('click', () => {
    state.wishlist.clear();
    saveWishlist();
    updateWishlistBadge();
    renderWishlistSection();
    renderProducts(false);
    showToast('Wishlist cleared');
  });
}

function openWishlistModal() {
  if (!wishlistModal) return;
  renderWishlistSection();
  wishlistModal.classList.remove('hidden');
  wishlistModal.classList.add('flex');
}

function closeWishlistModal() {
  if (!wishlistModal) return;
  wishlistModal.classList.add('hidden');
  wishlistModal.classList.remove('flex');
}
window.closeWishlistModal = closeWishlistModal;

if (wishlistCloseBtn) {
  wishlistCloseBtn.addEventListener('click', closeWishlistModal);
}
if (wishlistModal) {
  wishlistModal.addEventListener('click', (e) => {
    if (e.target === wishlistModal) closeWishlistModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !wishlistModal.classList.contains('hidden')) {
      closeWishlistModal();
    }
  });
}

function toggleWishlistFilterView() {
  openWishlistModal();
}

wishlistBtn.addEventListener('click', toggleWishlistFilterView);

// 4. Build Your Fiesta Box (Custom 4-Tub Bundle)
function renderFiestaBox() {
  // Picker cards
  fiestaPickerGrid.innerHTML = FIESTA_FLAVORS.map((f) => {
    const isFull = state.fiestaBox.length >= 4;
    return `
      <button type="button" onclick="addToFiestaBox('${f.id}')" ${isFull ? 'disabled' : ''} class="group text-left p-3 rounded-2xl border border-cacao/10 bg-cream/50 hover:bg-white hover:border-mango hover:shadow-warm transition-all disabled:opacity-50 disabled:cursor-not-allowed">
        <div class="aspect-square rounded-xl overflow-hidden bg-white mb-2.5">
          <img src="${f.image}" alt="${f.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform" />
        </div>
        <p class="text-[10px] font-bold text-rose">${f.tag}</p>
        <p class="font-display font-bold text-xs sm:text-sm text-cacao truncate">${f.name}</p>
        <div class="flex items-center justify-between mt-1.5">
          <span class="text-xs font-bold text-cacao/70">125ml • ₹${f.price}</span>
          <span class="w-6 h-6 rounded-full bg-cacao text-cream text-xs font-bold flex items-center justify-center">+</span>
        </div>
      </button>`;
  }).join('');

  // Visual 4 slots
  const slotsHtml = [0, 1, 2, 3]
    .map((slotIdx) => {
      const item = state.fiestaBox[slotIdx];
      if (item) {
        return `
        <div class="animate-pop relative p-3 rounded-2xl bg-white border-2 border-mango shadow-warm flex items-center gap-3">
          <img src="${item.image}" alt="${item.name}" class="w-12 h-12 rounded-xl object-cover shrink-0" />
          <div class="min-w-0 flex-1">
            <p class="text-[10px] font-bold text-mango uppercase">Scoop ${slotIdx + 1}</p>
            <p class="font-display font-bold text-xs text-cacao truncate">${item.name}</p>
          </div>
          <button type="button" onclick="removeFromFiestaBox(${slotIdx})" aria-label="Remove scoop" class="w-6 h-6 rounded-full bg-cream text-cacao/60 hover:bg-rose hover:text-white text-xs font-bold flex items-center justify-center shrink-0">✕</button>
        </div>`;
      }
      return `
      <div class="p-3 rounded-2xl border-2 border-dashed border-cacao/15 bg-white/50 flex items-center gap-3 h-[74px]">
        <div class="w-10 h-10 rounded-xl bg-cacao/5 flex items-center justify-center text-cacao/30 font-display font-bold text-sm">${slotIdx + 1}</div>
        <span class="text-xs font-semibold text-cacao/45">Pick Scoop #${slotIdx + 1}</span>
      </div>`;
    })
    .join('');

  fiestaSlotsEl.innerHTML = slotsHtml;

  // Progress & Pricing
  const count = state.fiestaBox.length;
  fiestaProgressText.textContent = `${count} of 4 scoops selected`;
  fiestaProgressBar.style.width = `${(count / 4) * 100}%`;

  const rawTotal = state.fiestaBox.reduce((sum, item) => sum + item.price, 0);
  const displayRaw = count === 0 ? 0 : rawTotal;
  const discounted = Math.round(displayRaw * 0.85);

  fiestaOriginalPrice.textContent = `₹${displayRaw}`;
  fiestaFinalPrice.textContent = `₹${discounted}`;

  if (count === 4) {
    fiestaAddBtn.disabled = false;
    fiestaAddBtn.textContent = `Add Fiesta Box to Cart — ₹${discounted}`;
  } else {
    fiestaAddBtn.disabled = true;
    fiestaAddBtn.textContent = `Select ${4 - count} More Scoop${4 - count > 1 ? 's' : ''} to Unlock 15% Off`;
  }
}

window.addToFiestaBox = function (flavorId) {
  if (state.fiestaBox.length >= 4) return;
  const flavor = FIESTA_FLAVORS.find((f) => f.id === flavorId);
  if (!flavor) return;
  state.fiestaBox.push(flavor);
  renderFiestaBox();
};

window.removeFromFiestaBox = function (slotIdx) {
  state.fiestaBox.splice(slotIdx, 1);
  renderFiestaBox();
};

fiestaAddBtn.addEventListener('click', () => {
  if (state.fiestaBox.length !== 4) return;
  const rawTotal = state.fiestaBox.reduce((sum, item) => sum + item.price, 0);
  const discounted = Math.round(rawTotal * 0.85);
  const summaryNames = state.fiestaBox.map((f) => f.name.split(' ')[0]).join(', ');
  const uniqueKey = `fiesta-box__${Date.now()}`;

  state.cart.push({
    key: uniqueKey,
    id: 'fiesta-box',
    name: 'Fiesta 4-Tub Box (15% Off)',
    sizeLabel: summaryNames,
    price: discounted,
    image: state.fiestaBox[0].image,
    qty: 1,
  });

  state.fiestaBox = [];
  renderFiestaBox();
  renderCart();
  openCartDrawer();
  showToast('Fiesta Box added with 15% discount!');
});

// 5. Cart Management & Slide-Over Drawer
function addToCart(id, name, sizeLabel, price, image) {
  const key = `${id}__${sizeLabel}`;
  const existing = state.cart.find((item) => item.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ key, id, name, sizeLabel, price, image, qty: 1 });
  }
  renderProducts(false);
  renderCart();
  showToast(`Added ${name} (${sizeLabel})`);
}

window.updateCartQty = function (key, delta) {
  const idx = state.cart.findIndex((item) => item.key === key);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }
  renderProducts(false);
  renderCart();
};

function renderCart() {
  const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
  cartCountBadge.textContent = totalItems;

  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const freeThreshold = 500;
  const remaining = Math.max(0, freeThreshold - subtotal);
  const progressPct = Math.min(100, (subtotal / freeThreshold) * 100);

  freeDeliveryBar.style.width = `${progressPct}%`;
  if (subtotal === 0) {
    freeDeliveryText.textContent = `Add ₹500 more for Free Dry-Ice Delivery!`;
  } else if (remaining > 0) {
    freeDeliveryText.textContent = `Add ₹${remaining} more for Free Dry-Ice Delivery!`;
  } else {
    freeDeliveryText.textContent = `🎉 Free -18°C Dry-Ice Delivery Unlocked!`;
  }

  const isDeliverable = currentDistanceKm <= DELIVERY_RADIUS_KM;
  const hasFirstOrderDiscount = Boolean(firstOrderPromo && firstOrderPromo.unlocked && isDeliverable && subtotal > 0);
  const discountAmount = hasFirstOrderDiscount ? Math.round(subtotal * 0.1) : 0;
  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const deliveryFee = !isDeliverable || subtotal === 0 || subtotal >= freeThreshold ? 0 : 49;

  cartSubtotalEl.textContent = `₹${subtotal}`;
  if (cartDiscountRowEl && cartDiscountAmountEl) {
    cartDiscountRowEl.classList.toggle('hidden', !hasFirstOrderDiscount);
    cartDiscountRowEl.classList.toggle('flex', hasFirstOrderDiscount);
    cartDiscountAmountEl.textContent = `-₹${discountAmount}`;
  }
  cartDeliveryFeeEl.textContent = !isDeliverable ? 'No Delivery' : subtotal === 0 ? '₹0' : deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`;
  cartTotalEl.textContent = `₹${discountedSubtotal + deliveryFee}`;
  checkoutBtn.disabled = state.cart.length === 0 || !isDeliverable;
  checkoutBtn.textContent = !isDeliverable
    ? `No Delivery (${currentDistanceKm.toFixed(1)} km — Over 10 km)`
    : 'Buy Now ->';

  if (!isDeliverable) {
    freeDeliveryBar.style.width = '0%';
    freeDeliveryText.textContent = `🚫 No Delivery — Your location is ${currentDistanceKm.toFixed(1)} km from our nearest branch (10 km limit).`;
  }

  if (state.cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="text-center py-14 space-y-3">
        <div class="w-16 h-16 mx-auto rounded-full bg-mango/15 flex items-center justify-center text-3xl">🍨</div>
        <p class="font-display font-bold text-lg text-cacao">Your chilled cart is empty</p>
        <p class="text-xs text-cacao/60 max-w-xs mx-auto">Add a 500ml tub or build a 4-scoop Fiesta Box to get started.</p>
      </div>`;
    return;
  }

  cartItemsContainer.innerHTML = state.cart
    .map(
      (item) => `
    <div class="bg-white rounded-2xl p-3.5 border border-cacao/8 shadow-warm flex items-center gap-3.5">
      <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-xl object-cover shrink-0 bg-cream" />
      <div class="flex-1 min-w-0">
        <h4 class="font-display font-bold text-sm text-cacao truncate">${item.name}</h4>
        <p class="text-[11px] text-cacao/60 truncate">${item.sizeLabel}</p>
        <p class="text-sm font-extrabold text-cacao mt-1">₹${item.price * item.qty}</p>
      </div>
      <div class="inline-flex items-center rounded-full bg-cream border border-cacao/12 h-8 px-1 gap-1.5 shrink-0">
        <button type="button" onclick="updateCartQty('${item.key}', -1)" class="w-6 h-6 rounded-full hover:bg-cacao hover:text-cream text-xs font-bold flex items-center justify-center transition-colors">−</button>
        <span class="text-xs font-extrabold min-w-[14px] text-center">${item.qty}</span>
        <button type="button" onclick="updateCartQty('${item.key}', 1)" class="w-6 h-6 rounded-full hover:bg-cacao hover:text-cream text-xs font-bold flex items-center justify-center transition-colors">+</button>
      </div>
    </div>`
    )
    .join('');
}

function openCartDrawer() {
  cartOverlay.classList.remove('hidden');
  requestAnimationFrame(() => {
    cartBackdrop.classList.remove('opacity-0');
    cartPanel.classList.remove('translate-x-full');
  });
}

function closeCartDrawer() {
  cartBackdrop.classList.add('opacity-0');
  cartPanel.classList.add('translate-x-full');
  setTimeout(() => {
    cartOverlay.classList.add('hidden');
  }, 320);
}

document.getElementById('cart-trigger-btn').addEventListener('click', openCartDrawer);
document.getElementById('cart-close-btn').addEventListener('click', closeCartDrawer);
cartBackdrop.addEventListener('click', closeCartDrawer);

const WHATSAPP_NUMBER = '918910574796';

checkoutBtn.addEventListener('click', () => {
  if (state.cart.length === 0) return;
  if (!isLocationVerified) {
    closeCartDrawer();
    openLocationModal();
    showToast('Please verify your delivery location first 📍');
    return;
  }

  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee = subtotal >= 500 ? 0 : 49;
  const total = subtotal + deliveryFee;

  const itemLines = state.cart
    .map((item, idx) => `${idx + 1}. ${item.qty}x ${item.name} (${item.sizeLabel}) — ₹${item.price * item.qty}`)
    .join('\n');

  const message = [
    '*New Order — Thandai & Co.* 🍨',
    `📍 *Delivery Location:* ${currentLocationChosen} (${currentDistanceKm.toFixed(1)} km)`,
    `🏪 *Branch:* ${currentBranchName}`,
    '',
    '*Order Items:*',
    itemLines,
    '',
    `Subtotal: ₹${subtotal}`,
    `Dry-Ice Delivery: ${deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}`,
    `*Total: ₹${total}*`,
  ].join('\n');

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

  showToast(`Sending order via WhatsApp for ${currentLocationChosen.split('•')[0].trim()}! ⚡`);
  state.cart = [];
  renderProducts(false);
  renderCart();
  closeCartDrawer();
});

// 6. Quick-View Modal
window.openQuickView = function (productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;
  const sizeIdx = state.selectedSizes[p.id] ?? 1;
  const activeSize = p.sizes[sizeIdx];

  quickviewContent.innerHTML = `
    <div class="grid sm:grid-cols-2">
      <div class="bg-cream p-6 flex items-center justify-center">
        <img src="${p.image}" alt="${p.name}" class="w-full aspect-square object-cover rounded-2xl shadow-warm" />
      </div>
      <div class="p-6 flex flex-col justify-between space-y-4">
        <div>
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-pistachio/12 text-pistachio text-[11px] font-extrabold">
            <span class="w-2 h-2 rounded-full bg-pistachio"></span>
            100% Eggless • A2 Milk
          </span>
          <h3 class="font-display font-extrabold text-2xl text-cacao mt-3">${p.name}</h3>
          <p class="text-xs font-semibold text-rose mt-1">${p.notes}</p>
          <p class="text-sm text-cacao/75 mt-3 leading-relaxed tracking-wide">${p.story}</p>
        </div>
        <div class="pt-4 border-t border-cacao/10 flex items-center justify-between gap-3">
          <div>
            <span class="text-[10px] uppercase font-bold text-cacao/50 block">${activeSize.label}</span>
            <span class="font-display font-extrabold text-2xl text-cacao">₹${activeSize.price}</span>
          </div>
          <button type="button" onclick="addProductToCart('${p.id}'); closeQuickView();" class="px-5 py-3 rounded-full bg-mango text-cacao font-extrabold text-sm shadow-warm hover:brightness-105">
            + Add to Cart
          </button>
        </div>
      </div>
    </div>`;

  quickviewModal.classList.remove('hidden');
  quickviewModal.classList.add('flex');
};

window.closeQuickView = function () {
  quickviewModal.classList.add('hidden');
  quickviewModal.classList.remove('flex');
};

const quickviewCloseBtn = document.getElementById('quickview-close');
if (quickviewCloseBtn) quickviewCloseBtn.addEventListener('click', closeQuickView);
if (quickviewModal) {
  quickviewModal.addEventListener('click', (e) => {
    if (e.target === quickviewModal) closeQuickView();
  });
}

// 7. Pincode / City Modal (Activated by Header Location Icon)
const headerLocationBtn = document.getElementById('header-location-btn');
const pincodeCloseBtn = document.getElementById('pincode-close');
const activeLocationText = document.getElementById('active-location-text');

const DELIVERY_RADIUS_KM = 10.0;
let currentDistanceKm = 0.5;
let currentLocationChosen = 'Bansberia (All Places, 712502) • 12 mins';
let currentBranchName = 'Bansberia Branch (712502)';
let isLocationVerified = false;

const NEARBY_SHOPS = [
  { name: 'Bansberia Branch (712502)', lat: 22.9665, lng: 88.4045 },
];

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

const locationPopupModal = document.getElementById('location-popup-modal');
const locationPopupContent = document.getElementById('location-popup-content');
const locationPopupClose = document.getElementById('location-popup-close');

function closeLocationPopup() {
  if (!locationPopupModal) return;
  locationPopupModal.classList.add('hidden');
  locationPopupModal.classList.remove('flex');
}

function showLocationVerifiedPopup(chosen, distanceKm = currentDistanceKm) {
  if (!locationPopupModal || !locationPopupContent) {
    showToast(`Location updated to ${chosen}`);
    return;
  }
  const isDeliverable = distanceKm <= DELIVERY_RADIUS_KM;
  const parts = chosen.split('•');
  const placeName = parts[0].trim();
  const etaText = parts[1] ? parts[1].trim() : '25 mins';

  if (isDeliverable) {
    locationPopupContent.innerHTML = `
      <div class="text-center space-y-3.5">
        <div class="w-14 h-14 mx-auto rounded-full bg-pistachio/15 border border-pistachio/30 flex items-center justify-center text-2xl">📍</div>
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pistachio/12 text-pistachio text-xs font-extrabold">
          ✅ Within 10 km (${distanceKm.toFixed(1)} km) • Delivery Available
        </span>
        <h3 class="font-display font-extrabold text-xl sm:text-2xl text-cacao">
          Delivery will take place at ${placeName}
        </h3>
        <p class="text-xs sm:text-sm text-cacao/70 leading-relaxed">
          From our nearest branch (<strong>${currentBranchName}</strong>, <strong>${distanceKm.toFixed(1)} km</strong> away). Your chilled scoops will arrive in <strong>${etaText}</strong>.
        </p>
        <button type="button" onclick="closeLocationPopup(); document.getElementById('flavors').scrollIntoView({ behavior: 'smooth' });"
          class="w-full py-3.5 rounded-full bg-mango text-cacao font-extrabold text-sm shadow-warm hover:brightness-105 transition-all">
          Start Ordering Chilled Scoops
        </button>
      </div>`;
  } else {
    locationPopupContent.innerHTML = `
      <div class="text-center space-y-3.5">
        <div class="w-14 h-14 mx-auto rounded-full bg-rose/12 border border-rose/25 flex items-center justify-center text-2xl">🚫</div>
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose/12 text-rose text-xs font-extrabold">
          Over 10 km (${distanceKm.toFixed(1)} km) • No Delivery
        </span>
        <h3 class="font-display font-extrabold text-xl sm:text-2xl text-cacao">
          No Delivery at ${placeName}
        </h3>
        <p class="text-xs sm:text-sm text-cacao/70 leading-relaxed">
          ${placeName} is <strong>${distanceKm.toFixed(1)} km</strong> from our nearest branch (<strong>${currentBranchName}</strong>). Delivery is only available within <strong>10.0 km</strong>.
        </p>
        <button type="button" onclick="closeLocationPopup(); openLocationModal();"
          class="w-full py-3.5 rounded-full bg-cacao text-cream font-extrabold text-sm shadow-warm hover:bg-cacao/90 transition-all">
          Choose Another Location
        </button>
      </div>`;
  }

  locationPopupModal.classList.remove('hidden');
  locationPopupModal.classList.add('flex');
}

window.openLocationModal = openLocationModal;
window.closeLocationPopup = closeLocationPopup;
if (locationPopupClose) locationPopupClose.addEventListener('click', closeLocationPopup);
if (locationPopupModal) {
  locationPopupModal.addEventListener('click', (e) => {
    if (e.target === locationPopupModal) closeLocationPopup();
  });
}

function updateDistanceUI() {
  const isDeliverable = currentDistanceKm <= DELIVERY_RADIUS_KM;
  const badge = document.getElementById('active-location-badge');
  const sliderVal = document.getElementById('distance-slider-value');
  const slider = document.getElementById('distance-slider');
  if (slider) slider.value = currentDistanceKm.toFixed(1);
  if (sliderVal) {
    sliderVal.textContent = `${currentDistanceKm.toFixed(1)} km`;
    sliderVal.className = isDeliverable ? 'text-pistachio' : 'text-rose';
  }
  if (activeLocationText) {
    activeLocationText.textContent = isDeliverable
      ? `Active: ${currentLocationChosen} (${currentDistanceKm.toFixed(1)} km • Delivery)`
      : `No Delivery: ${currentLocationChosen} (${currentDistanceKm.toFixed(1)} km > 10 km)`;
  }
  if (badge) {
    badge.className = isDeliverable
      ? 'mb-3 px-3.5 py-2 rounded-xl bg-pistachio/12 border border-pistachio/25 text-xs font-bold text-pistachio flex items-center gap-2'
      : 'mb-3 px-3.5 py-2 rounded-xl bg-rose/10 border border-rose/25 text-xs font-bold text-rose flex items-center gap-2';
  }
  if (headerLocationBtn) {
    headerLocationBtn.classList.toggle('border-rose/40', !isDeliverable);
    headerLocationBtn.classList.toggle('text-rose', !isDeliverable);
    headerLocationBtn.title = isDeliverable
      ? `Delivering to ${currentLocationChosen} (${currentDistanceKm.toFixed(1)} km)`
      : `No Delivery (${currentDistanceKm.toFixed(1)} km > 10 km)`;
  }
}

function applyLocationChoice(chosen, distanceKm = 2.5, silent = false, branchName = null) {
  currentLocationChosen = chosen;
  currentDistanceKm = parseFloat(distanceKm);
  currentBranchName = branchName || `${chosen.split('•')[0].trim()} Branch`;
  if (pincodeLabel) pincodeLabel.textContent = `Delivering to ${chosen}`;
  updateDistanceUI();
  renderCart();
  document.querySelectorAll('.city-option').forEach((opt) => {
    const isMatch = opt.dataset.city === chosen;
    opt.classList.toggle('border-mango', isMatch);
    opt.classList.toggle('bg-mango/10', isMatch);
  });
  if (!silent) {
    isLocationVerified = true;
    closeLocationModal();
    showLocationVerifiedPopup(chosen, currentDistanceKm);
  }
}
window.applyLocationChoice = applyLocationChoice;

const verifyActiveLocationBtn = document.getElementById('verify-active-location-btn');
if (verifyActiveLocationBtn) {
  verifyActiveLocationBtn.addEventListener('click', () => {
    applyLocationChoice(currentLocationChosen, currentDistanceKm, false, currentBranchName);
  });
}

const customAreaForm = document.getElementById('custom-area-form');
const customAreaInput = document.getElementById('custom-area-input');
const customAreaZone = document.getElementById('custom-area-zone');
const areaHistoryContainer = document.getElementById('city-options');
const clearAreaHistoryBtn = document.getElementById('clear-area-history-btn');

let areaHistory = [];
try {
  const savedHist = localStorage.getItem('thandai_area_history');
  if (savedHist) areaHistory = JSON.parse(savedHist) || [];
} catch (_) {
  areaHistory = [];
}

function saveAreaHistory() {
  try {
    localStorage.setItem('thandai_area_history', JSON.stringify(areaHistory));
  } catch (_) { }
}

function addToAreaHistory(city, distance) {
  areaHistory = [{ city, distance }, ...areaHistory.filter((item) => item.city !== city)].slice(0, 6);
  saveAreaHistory();
  renderAreaHistory();
}

window.removeAreaHistoryItem = function (index, event) {
  event.stopPropagation();
  areaHistory.splice(index, 1);
  saveAreaHistory();
  renderAreaHistory();
};

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[ch]));
}

window.selectAreaHistoryItem = function (index) {
  const item = areaHistory[index];
  if (!item) return;
  applyLocationChoice(item.city, item.distance, false, currentBranchName);
};

function renderAreaHistory() {
  if (!areaHistoryContainer) return;
  if (clearAreaHistoryBtn) {
    clearAreaHistoryBtn.classList.toggle('hidden', areaHistory.length === 0);
  }
  if (areaHistory.length === 0) {
    areaHistoryContainer.innerHTML = `
      <p class="text-xs text-cacao/55 text-center py-3 px-4 rounded-xl bg-cream/70 border border-dashed border-cacao/15">
        No area history yet — enter your area above to save &amp; verify it.
      </p>`;
    return;
  }

  areaHistoryContainer.innerHTML = areaHistory
    .map((item, idx) => {
      const isDeliverable = item.distance <= DELIVERY_RADIUS_KM;
      const isActive = item.city === currentLocationChosen;
      return `
        <div onclick="selectAreaHistoryItem(${idx})"
          class="city-option cursor-pointer w-full text-left px-3.5 py-2.5 rounded-xl border ${isActive ? 'border-mango bg-mango/10' : 'border-cacao/10 hover:border-mango'} font-semibold text-xs sm:text-sm flex justify-between items-center gap-2 transition-colors">
          <span class="inline-flex items-center gap-2 min-w-0">
            <svg class="w-4 h-4 ${isDeliverable ? 'text-mango' : 'text-rose'} shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
            <span class="truncate">${escapeHtml(item.city)}</span>
          </span>
          <span class="flex items-center gap-2 shrink-0">
            <span class="text-[11px] font-bold ${isDeliverable ? 'text-pistachio' : 'text-rose'}">${isDeliverable ? 'Delivery' : 'No Delivery'}</span>
            <button type="button" onclick="removeAreaHistoryItem(${idx}, event)" aria-label="Remove from history"
              class="w-5 h-5 rounded-full bg-cream text-cacao/50 hover:bg-rose hover:text-white text-[10px] font-bold flex items-center justify-center transition-colors">✕</button>
          </span>
        </div>`;
    })
    .join('');
}

if (clearAreaHistoryBtn) {
  clearAreaHistoryBtn.addEventListener('click', () => {
    areaHistory = [];
    saveAreaHistory();
    renderAreaHistory();
    showToast('Area history cleared');
  });
}

if (customAreaForm && customAreaInput && customAreaZone) {
  customAreaForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const areaName = customAreaInput.value.trim();
    if (!areaName) {
      showToast('Please enter your area name');
      customAreaInput.focus();
      return;
    }
    const [zoneName, distStr, etaText] = customAreaZone.value.split('|');
    const dist = parseFloat(distStr || '1.0');
    const formatted = zoneName === 'Outside Zone'
      ? `${areaName} (Outside Zone) • No Delivery`
      : `${areaName}, ${zoneName} • ${etaText}`;
    addToAreaHistory(formatted, dist);
    applyLocationChoice(formatted, dist, false, currentBranchName);
    customAreaInput.value = '';
  });
}

function openLocationModal() {
  if (!pincodeModal) return;
  pincodeModal.classList.remove('hidden');
  pincodeModal.classList.add('flex');
  if (headerLocationBtn) {
    headerLocationBtn.classList.add('ring-2', 'ring-mango/40', 'border-mango', 'bg-mango/10');
  }
}

function closeLocationModal() {
  if (!pincodeModal) return;
  pincodeModal.classList.add('hidden');
  pincodeModal.classList.remove('flex');
  if (headerLocationBtn) {
    headerLocationBtn.classList.remove('ring-2', 'ring-mango/40', 'border-mango', 'bg-mango/10');
  }
}

if (pincodeBtn && pincodeModal) {
  pincodeBtn.addEventListener('click', openLocationModal);
}

if (headerLocationBtn && pincodeModal) {
  headerLocationBtn.addEventListener('click', openLocationModal);
}

if (pincodeCloseBtn) {
  pincodeCloseBtn.addEventListener('click', closeLocationModal);
}

if (pincodeModal) {
  pincodeModal.addEventListener('click', (e) => {
    if (e.target === pincodeModal) closeLocationModal();
  });
}

// Mobile Navigation Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
const mobileMenuIconOpen = document.getElementById('mobile-menu-icon-open');
const mobileMenuIconClose = document.getElementById('mobile-menu-icon-close');

function setMobileMenuOpen(isOpen) {
  if (!mobileNavDrawer || !mobileMenuBtn) return;
  mobileNavDrawer.classList.toggle('hidden', !isOpen);
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  if (mobileMenuIconOpen) mobileMenuIconOpen.classList.toggle('hidden', isOpen);
  if (mobileMenuIconClose) mobileMenuIconClose.classList.toggle('hidden', !isOpen);
}

if (mobileMenuBtn && mobileNavDrawer) {
  mobileMenuBtn.addEventListener('click', () => {
    const isCurrentlyOpen = !mobileNavDrawer.classList.contains('hidden');
    setMobileMenuOpen(!isCurrentlyOpen);
  });

  mobileNavDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMobileMenuOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileNavDrawer.classList.contains('hidden')) {
      setMobileMenuOpen(false);
    }
  });

  const mobileLocationBtn = document.getElementById('mobile-location-btn');
  if (mobileLocationBtn) {
    mobileLocationBtn.addEventListener('click', () => {
      setMobileMenuOpen(false);
      openLocationModal();
    });
  }

  const mobileWishlistBtn = document.getElementById('mobile-wishlist-btn');
  if (mobileWishlistBtn) {
    mobileWishlistBtn.addEventListener('click', () => {
      setMobileMenuOpen(false);
      toggleWishlistFilterView();
    });
  }
}

// First-Visit 10% Discount Modal
const FIRST_DISCOUNT_STORAGE_KEY = 'thandai_first_order_promo';
let firstOrderPromo = null;
try {
  const savedPromo = localStorage.getItem(FIRST_DISCOUNT_STORAGE_KEY);
  if (savedPromo) firstOrderPromo = JSON.parse(savedPromo);
} catch (_) {
  firstOrderPromo = null;
}

const firstDiscountModal = document.getElementById('first-discount-modal');
const firstDiscountClose = document.getElementById('first-discount-close');
const firstDiscountSkip = document.getElementById('first-discount-skip');
const firstDiscountDone = document.getElementById('first-discount-done');
const firstDiscountForm = document.getElementById('first-discount-form');
const firstDiscountEmail = document.getElementById('first-discount-email');
const firstDiscountArea = document.getElementById('first-discount-area');
const firstDiscountZone = document.getElementById('first-discount-zone');
const firstDiscountError = document.getElementById('first-discount-error');
const firstDiscountFormWrap = document.getElementById('first-discount-form-wrap');
const firstDiscountSuccess = document.getElementById('first-discount-success');
const firstDiscountSuccessMsg = document.getElementById('first-discount-success-msg');

function saveFirstOrderPromo(data) {
  firstOrderPromo = data;
  try {
    localStorage.setItem(FIRST_DISCOUNT_STORAGE_KEY, JSON.stringify(data));
  } catch (_) { }
}

function openFirstDiscountModal() {
  if (!firstDiscountModal) return;
  firstDiscountModal.classList.remove('hidden');
  firstDiscountModal.classList.add('flex');
}

function closeFirstDiscountModal(markDismissed = false) {
  if (!firstDiscountModal) return;
  firstDiscountModal.classList.add('hidden');
  firstDiscountModal.classList.remove('flex');
  if (markDismissed && (!firstOrderPromo || !firstOrderPromo.unlocked)) {
    saveFirstOrderPromo({ dismissed: true });
  }
}

if (firstDiscountClose) {
  firstDiscountClose.addEventListener('click', () => closeFirstDiscountModal(true));
}
if (firstDiscountSkip) {
  firstDiscountSkip.addEventListener('click', () => closeFirstDiscountModal(true));
}
if (firstDiscountDone) {
  firstDiscountDone.addEventListener('click', () => {
    closeFirstDiscountModal(false);
    const flavorsEl = document.getElementById('flavors');
    if (flavorsEl) flavorsEl.scrollIntoView({ behavior: 'smooth' });
  });
}
if (firstDiscountModal) {
  firstDiscountModal.addEventListener('click', (e) => {
    if (e.target === firstDiscountModal) closeFirstDiscountModal(true);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !firstDiscountModal.classList.contains('hidden')) {
      closeFirstDiscountModal(true);
    }
  });
}

if (firstDiscountForm && firstDiscountEmail && firstDiscountArea && firstDiscountZone) {
  firstDiscountForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = firstDiscountEmail.value.trim();
    const areaName = firstDiscountArea.value.trim();

    if (!email || !firstDiscountEmail.checkValidity()) {
      if (firstDiscountError) {
        firstDiscountError.textContent = 'Please enter a valid email address.';
        firstDiscountError.classList.remove('hidden');
      }
      firstDiscountEmail.focus();
      return;
    }

    if (!areaName) {
      if (firstDiscountError) {
        firstDiscountError.textContent = 'Please enter your delivery area.';
        firstDiscountError.classList.remove('hidden');
      }
      firstDiscountArea.focus();
      return;
    }

    const [zoneName, distStr, etaText] = firstDiscountZone.value.split('|');
    const dist = parseFloat(distStr || '1.0');
    const isDeliverable = dist <= DELIVERY_RADIUS_KM;

    if (!isDeliverable) {
      if (firstDiscountError) {
        firstDiscountError.textContent = `Sorry, ${areaName} (${dist.toFixed(1)} km) is outside our 10 km delivery zone. Select Bansberia, Tribeni, or Bandel to unlock the 10% discount.`;
        firstDiscountError.classList.remove('hidden');
      }
      return;
    }

    if (firstDiscountError) firstDiscountError.classList.add('hidden');

    const formattedLocation = `${areaName}, ${zoneName} • ${etaText}`;
    saveFirstOrderPromo({
      unlocked: true,
      email,
      location: formattedLocation,
      distance: dist,
    });

    addToAreaHistory(formattedLocation, dist);
    applyLocationChoice(formattedLocation, dist, true, currentBranchName);

    if (firstDiscountFormWrap) firstDiscountFormWrap.classList.add('hidden');
    if (firstDiscountSuccess) firstDiscountSuccess.classList.remove('hidden');
    if (firstDiscountSuccessMsg) {
      firstDiscountSuccessMsg.innerHTML = `Welcome <strong>${escapeHtml(email)}</strong>! Delivery to <strong>${escapeHtml(areaName)}, ${escapeHtml(zoneName)}</strong> is verified (${dist.toFixed(1)} km). Your <strong>10% discount</strong> is now active in your cart.`;
    }

    renderCart();
    showToast('🎉 10% First-Order Discount unlocked!');
  });
}

// Header Brand Reset (Full Website Reset)
const brandResetLink = document.getElementById('brand-reset-link');
if (brandResetLink) {
  brandResetLink.addEventListener('click', (e) => {
    e.preventDefault();
    try {
      localStorage.removeItem('thandai_area_history');
      localStorage.removeItem(FIRST_DISCOUNT_STORAGE_KEY);
      if (window.location.hash) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    } catch {
      // Ignore storage/history restrictions
    }
    window.scrollTo(0, 0);
    window.location.reload();
  });
}

// Initial Render
setHeroFlavor('mango');
renderProducts();
updateWishlistBadge();
renderWishlistSection();
renderFiestaBox();
renderCart();
renderAreaHistory();

// Page Load & Scroll-Reveal Animations
(function initPageLoadAnimations() {
  const pageLoader = document.getElementById('page-loader');
  let revealed = false;

  function revealPage() {
    if (revealed) return;
    revealed = true;
    if (pageLoader) {
      pageLoader.classList.add('is-done');
    }
    document.body.classList.add('page-loaded');
    if (!firstOrderPromo) {
      setTimeout(openFirstDiscountModal, 650);
    }
  }

  window.addEventListener('load', () => {
    setTimeout(revealPage, 450);
  });

  // Fallback so the splash never blocks if an external resource is slow
  setTimeout(revealPage, 1500);

  const revealSections = document.querySelectorAll('.reveal-section');
  if ('IntersectionObserver' in window && revealSections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '60px 0px' }
    );
    revealSections.forEach((sec) => observer.observe(sec));
  } else {
    revealSections.forEach((sec) => sec.classList.add('is-visible'));
  }
})();
