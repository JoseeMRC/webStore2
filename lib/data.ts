import { Product, Collection } from "@/types";

export const collections: Collection[] = [
  {
    id: "col-1",
    handle: "mens-clothing",
    title: "Men's Clothing",
    description: "Elevate your wardrobe with our premium men's collection",
    image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800&q=80",
    productCount: 24,
  },
  {
    id: "col-2",
    handle: "womens-clothing",
    title: "Women's Clothing",
    description: "Discover the latest trends in women's fashion",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80",
    productCount: 36,
  },
  {
    id: "col-3",
    handle: "accessories",
    title: "Accessories",
    description: "Complete your look with our curated accessories",
    image: "https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?w=800&q=80",
    productCount: 18,
  },
  {
    id: "col-4",
    handle: "footwear",
    title: "Footwear",
    description: "Step into style with our premium footwear collection",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    productCount: 20,
  },
  {
    id: "col-5",
    handle: "new-arrivals",
    title: "New Arrivals",
    description: "Be the first to wear our latest designs",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80",
    productCount: 12,
  },
  {
    id: "col-6",
    handle: "sale",
    title: "Sale",
    description: "Great deals on premium fashion",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80",
    productCount: 30,
  },
];

export const products: Product[] = [
  {
    id: "prod-1",
    handle: "classic-white-tee",
    title: "Classic White Essential Tee",
    description: "Our signature essential tee crafted from 100% organic cotton. The perfect everyday basic that pairs effortlessly with anything in your wardrobe. Pre-shrunk fabric ensures a consistent fit wash after wash.",
    price: 35,
    compareAtPrice: 50,
    currency: "USD",
    images: [
      { id: "img-1-1", src: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80", alt: "Classic White Tee Front" },
      { id: "img-1-2", src: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80", alt: "Classic White Tee Back" },
      { id: "img-1-3", src: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&q=80", alt: "Classic White Tee Detail" },
    ],
    category: "T-Shirts",
    collectionHandle: "mens-clothing",
    tags: ["cotton", "basics", "essentials", "sale"],
    options: [
      { id: "opt-1", name: "Size", values: ["XS", "S", "M", "L", "XL", "XXL"] },
      { id: "opt-2", name: "Color", values: ["White", "Black", "Gray", "Navy"] },
    ],
    variants: [
      { id: "var-1", name: "XS / White", value: "XS", available: true },
      { id: "var-2", name: "S / White", value: "S", available: true },
      { id: "var-3", name: "M / White", value: "M", available: true },
      { id: "var-4", name: "L / White", value: "L", available: true },
      { id: "var-5", name: "XL / White", value: "XL", available: false },
    ],
    rating: 4.8,
    reviewCount: 234,
    reviews: [
      { id: "rev-1", author: "James M.", rating: 5, title: "Best basic tee ever", body: "Incredibly soft fabric and great fit. Bought 3 more colors!", date: "2024-11-15", verified: true },
      { id: "rev-2", author: "Sarah K.", rating: 4, title: "Great quality", body: "Love the quality, runs slightly large but perfect after washing.", date: "2024-10-20", verified: true },
    ],
    badge: "sale",
    inventory: 45,
    sku: "CWT-001",
    vendor: "Luxe Basics",
    featured: true,
  },
  {
    id: "prod-2",
    handle: "slim-fit-chinos",
    title: "Premium Slim-Fit Chinos",
    description: "Tailored slim-fit chinos made from stretch cotton blend for all-day comfort. Features a clean, modern silhouette perfect for both casual and smart-casual occasions. Available in a range of versatile colors.",
    price: 89,
    currency: "USD",
    images: [
      { id: "img-2-1", src: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80", alt: "Slim Fit Chinos" },
      { id: "img-2-2", src: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80", alt: "Chinos Detail" },
    ],
    category: "Pants",
    collectionHandle: "mens-clothing",
    tags: ["chinos", "pants", "formal", "casual"],
    options: [
      { id: "opt-3", name: "Size", values: ["28", "30", "32", "34", "36", "38"] },
      { id: "opt-4", name: "Color", values: ["Khaki", "Navy", "Olive", "Black"] },
    ],
    variants: [
      { id: "var-6", name: "30 / Khaki", value: "30", available: true },
      { id: "var-7", name: "32 / Khaki", value: "32", available: true },
      { id: "var-8", name: "34 / Khaki", value: "34", available: true },
    ],
    rating: 4.6,
    reviewCount: 156,
    reviews: [
      { id: "rev-3", author: "Mike D.", rating: 5, title: "Perfect fit!", body: "These are my go-to chinos. Great quality and the slim fit is spot on.", date: "2024-12-01", verified: true },
    ],
    badge: "bestseller",
    inventory: 28,
    sku: "SFC-002",
    vendor: "ModernTailor",
    featured: true,
  },
  {
    id: "prod-3",
    handle: "floral-wrap-dress",
    title: "Vintage Floral Wrap Dress",
    description: "A stunning wrap dress featuring an exclusive floral print on fluid viscose fabric. The adjustable wrap design flatters all body types, while the flutter sleeves add a romantic touch. Perfect for garden parties, brunches, or date nights.",
    price: 120,
    compareAtPrice: 160,
    currency: "USD",
    images: [
      { id: "img-3-1", src: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80", alt: "Floral Wrap Dress" },
      { id: "img-3-2", src: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80", alt: "Floral Wrap Dress Side" },
    ],
    category: "Dresses",
    collectionHandle: "womens-clothing",
    tags: ["dress", "floral", "summer", "sale"],
    options: [
      { id: "opt-5", name: "Size", values: ["XS", "S", "M", "L", "XL"] },
    ],
    variants: [
      { id: "var-9", name: "XS", value: "XS", available: true },
      { id: "var-10", name: "S", value: "S", available: true },
      { id: "var-11", name: "M", value: "M", available: true },
      { id: "var-12", name: "L", value: "L", available: false },
    ],
    rating: 4.9,
    reviewCount: 312,
    reviews: [
      { id: "rev-4", author: "Emma L.", rating: 5, title: "Absolutely gorgeous!", body: "Got so many compliments wearing this. The fabric is luxurious.", date: "2024-11-28", verified: true },
      { id: "rev-5", author: "Sofia R.", rating: 5, title: "Perfect summer dress", body: "True to size and the print is even more beautiful in person!", date: "2024-11-15", verified: true },
    ],
    badge: "sale",
    inventory: 12,
    sku: "FWD-003",
    vendor: "Bloom & Co",
    featured: true,
  },
  {
    id: "prod-4",
    handle: "leather-crossbody-bag",
    title: "Genuine Leather Crossbody Bag",
    description: "Crafted from full-grain Italian leather, this crossbody bag develops a beautiful patina over time. Features multiple compartments for organization, an adjustable strap, and antique brass hardware. A lifetime investment piece.",
    price: 249,
    currency: "USD",
    images: [
      { id: "img-4-1", src: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80", alt: "Leather Crossbody Bag" },
      { id: "img-4-2", src: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80", alt: "Bag Interior" },
    ],
    category: "Bags",
    collectionHandle: "accessories",
    tags: ["leather", "bag", "luxury", "accessories"],
    options: [
      { id: "opt-6", name: "Color", values: ["Tan", "Black", "Cognac", "Burgundy"] },
    ],
    variants: [
      { id: "var-13", name: "Tan", value: "Tan", available: true },
      { id: "var-14", name: "Black", value: "Black", available: true },
      { id: "var-15", name: "Cognac", value: "Cognac", available: true },
      { id: "var-16", name: "Burgundy", value: "Burgundy", available: false },
    ],
    rating: 4.7,
    reviewCount: 89,
    reviews: [
      { id: "rev-6", author: "Claire H.", rating: 5, title: "Worth every penny", body: "The leather quality is exceptional. This bag is going to last decades.", date: "2024-12-05", verified: true },
    ],
    badge: "new",
    inventory: 8,
    sku: "LCB-004",
    vendor: "Artisan Leather Co.",
    featured: true,
  },
  {
    id: "prod-5",
    handle: "white-sneakers",
    title: "Premium White Leather Sneakers",
    description: "Clean, minimalist white leather sneakers with a vulcanized rubber sole. Inspired by classic European sports shoes, these versatile sneakers elevate any casual outfit. Features a cushioned insole for all-day comfort.",
    price: 145,
    currency: "USD",
    images: [
      { id: "img-5-1", src: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80", alt: "White Sneakers" },
      { id: "img-5-2", src: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80", alt: "Sneaker Side" },
    ],
    category: "Sneakers",
    collectionHandle: "footwear",
    tags: ["sneakers", "shoes", "white", "leather"],
    options: [
      { id: "opt-7", name: "Size", values: ["6", "7", "8", "9", "10", "11", "12"] },
    ],
    variants: [
      { id: "var-17", name: "8", value: "8", available: true },
      { id: "var-18", name: "9", value: "9", available: true },
      { id: "var-19", name: "10", value: "10", available: true },
      { id: "var-20", name: "11", value: "11", available: false },
    ],
    rating: 4.5,
    reviewCount: 178,
    reviews: [
      { id: "rev-7", author: "Alex P.", rating: 5, title: "Clean and comfortable", body: "Best white sneakers I've owned. Easy to clean and super comfortable.", date: "2024-11-20", verified: true },
    ],
    badge: "bestseller",
    inventory: 32,
    sku: "PWS-005",
    vendor: "StepUp",
    featured: true,
  },
  {
    id: "prod-6",
    handle: "cashmere-sweater",
    title: "Luxury Cashmere Crew Neck",
    description: "Indulge in the ultimate softness of 100% pure Grade-A Mongolian cashmere. This classic crew neck sweater features a refined ribbed trim and dropped shoulders for a relaxed yet polished look. An investment in timeless luxury.",
    price: 320,
    compareAtPrice: 420,
    currency: "USD",
    images: [
      { id: "img-6-1", src: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80", alt: "Cashmere Sweater" },
      { id: "img-6-2", src: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80", alt: "Sweater Detail" },
    ],
    category: "Knitwear",
    collectionHandle: "womens-clothing",
    tags: ["cashmere", "knitwear", "luxury", "sale"],
    options: [
      { id: "opt-8", name: "Size", values: ["XS", "S", "M", "L", "XL"] },
      { id: "opt-9", name: "Color", values: ["Camel", "Ivory", "Blush", "Sage", "Midnight"] },
    ],
    variants: [
      { id: "var-21", name: "S / Camel", value: "S", available: true },
      { id: "var-22", name: "M / Camel", value: "M", available: true },
      { id: "var-23", name: "L / Camel", value: "L", available: true },
    ],
    rating: 4.9,
    reviewCount: 145,
    reviews: [
      { id: "rev-8", author: "Victoria B.", rating: 5, title: "Ridiculously soft", body: "The softest sweater I've ever worn. Worth the splurge!", date: "2024-12-10", verified: true },
    ],
    badge: "sale",
    inventory: 15,
    sku: "LCC-006",
    vendor: "Kashmir Luxe",
    featured: true,
  },
  {
    id: "prod-7",
    handle: "structured-blazer",
    title: "Tailored Wool-Blend Blazer",
    description: "A sharp, structured blazer crafted from a premium wool-poly blend. Features a single-button closure, notched lapels, and functional pockets. The half-lined interior ensures comfort while maintaining a crisp silhouette.",
    price: 185,
    currency: "USD",
    images: [
      { id: "img-7-1", src: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80", alt: "Structured Blazer" },
      { id: "img-7-2", src: "https://images.unsplash.com/photo-1598808503746-f34cfbe8d05e?w=800&q=80", alt: "Blazer Detail" },
    ],
    category: "Blazers",
    collectionHandle: "mens-clothing",
    tags: ["blazer", "formal", "wool", "professional"],
    options: [
      { id: "opt-10", name: "Size", values: ["S", "M", "L", "XL", "XXL"] },
      { id: "opt-11", name: "Color", values: ["Charcoal", "Navy", "Black", "Camel"] },
    ],
    variants: [
      { id: "var-24", name: "M / Charcoal", value: "M", available: true },
      { id: "var-25", name: "L / Charcoal", value: "L", available: true },
    ],
    rating: 4.7,
    reviewCount: 67,
    reviews: [],
    badge: "new",
    inventory: 20,
    sku: "TWB-007",
    vendor: "Sharp & Co",
    featured: false,
  },
  {
    id: "prod-8",
    handle: "silk-blouse",
    title: "Pure Silk Button-Down Blouse",
    description: "Effortlessly elegant pure silk blouse with a fluid drape and lustrous finish. Features a classic button-down design with a slightly oversized fit for a modern, luxurious look. Pairs beautifully with tailored trousers or denim.",
    price: 195,
    compareAtPrice: 250,
    currency: "USD",
    images: [
      { id: "img-8-1", src: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=800&q=80", alt: "Silk Blouse" },
      { id: "img-8-2", src: "https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=800&q=80", alt: "Blouse Detail" },
    ],
    category: "Tops",
    collectionHandle: "womens-clothing",
    tags: ["silk", "blouse", "luxury", "sale"],
    options: [
      { id: "opt-12", name: "Size", values: ["XS", "S", "M", "L", "XL"] },
      { id: "opt-13", name: "Color", values: ["Ivory", "Blush", "Cobalt", "Emerald"] },
    ],
    variants: [
      { id: "var-26", name: "S / Ivory", value: "S", available: true },
      { id: "var-27", name: "M / Ivory", value: "M", available: true },
    ],
    rating: 4.8,
    reviewCount: 201,
    reviews: [],
    badge: "sale",
    inventory: 18,
    sku: "PSB-008",
    vendor: "Soie Paris",
    featured: false,
  },
  {
    id: "prod-9",
    handle: "chelsea-boots",
    title: "Suede Chelsea Boots",
    description: "Classic Chelsea boots in premium suede leather with elastic side panels for easy on/off. Features a stacked leather heel and rubber sole for durability and all-day comfort. A timeless footwear staple.",
    price: 225,
    currency: "USD",
    images: [
      { id: "img-9-1", src: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800&q=80", alt: "Chelsea Boots" },
      { id: "img-9-2", src: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=800&q=80", alt: "Boots Detail" },
    ],
    category: "Boots",
    collectionHandle: "footwear",
    tags: ["boots", "suede", "chelsea", "classic"],
    options: [
      { id: "opt-14", name: "Size", values: ["6", "7", "8", "9", "10", "11"] },
      { id: "opt-15", name: "Color", values: ["Tan", "Black", "Chocolate"] },
    ],
    variants: [
      { id: "var-28", name: "8 / Tan", value: "8", available: true },
      { id: "var-29", name: "9 / Tan", value: "9", available: true },
    ],
    rating: 4.6,
    reviewCount: 93,
    reviews: [],
    badge: "new",
    inventory: 22,
    sku: "SCB-009",
    vendor: "Heritage Footwear",
    featured: false,
  },
  {
    id: "prod-10",
    handle: "linen-shirt",
    title: "Relaxed Linen Summer Shirt",
    description: "Breathable 100% linen shirt perfect for warm weather. Features a classic collar, chest pocket, and relaxed fit. Gets softer with every wash. The ideal vacation or weekend shirt.",
    price: 75,
    currency: "USD",
    images: [
      { id: "img-10-1", src: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80", alt: "Linen Shirt" },
      { id: "img-10-2", src: "https://images.unsplash.com/photo-1589310243389-96a5483213a8?w=800&q=80", alt: "Linen Shirt Back" },
    ],
    category: "Shirts",
    collectionHandle: "mens-clothing",
    tags: ["linen", "shirt", "summer", "casual"],
    options: [
      { id: "opt-16", name: "Size", values: ["S", "M", "L", "XL", "XXL"] },
      { id: "opt-17", name: "Color", values: ["White", "Sky Blue", "Sand", "Sage"] },
    ],
    variants: [
      { id: "var-30", name: "M / White", value: "M", available: true },
      { id: "var-31", name: "L / White", value: "L", available: true },
    ],
    rating: 4.5,
    reviewCount: 112,
    reviews: [],
    badge: "new",
    inventory: 40,
    sku: "RLS-010",
    vendor: "LinenCo",
    featured: false,
  },
  {
    id: "prod-11",
    handle: "sunglasses",
    title: "Polarized Aviator Sunglasses",
    description: "Classic aviator sunglasses with polarized UV400 lenses. Features a lightweight titanium frame and spring hinges for a comfortable fit. Comes in a premium leather case with cleaning cloth.",
    price: 155,
    compareAtPrice: 195,
    currency: "USD",
    images: [
      { id: "img-11-1", src: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80", alt: "Aviator Sunglasses" },
      { id: "img-11-2", src: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80", alt: "Sunglasses Side" },
    ],
    category: "Eyewear",
    collectionHandle: "accessories",
    tags: ["sunglasses", "accessories", "summer", "sale"],
    options: [
      { id: "opt-18", name: "Color", values: ["Gold/Brown", "Silver/Gray", "Black/Green"] },
    ],
    variants: [
      { id: "var-32", name: "Gold/Brown", value: "Gold/Brown", available: true },
      { id: "var-33", name: "Silver/Gray", value: "Silver/Gray", available: true },
    ],
    rating: 4.4,
    reviewCount: 78,
    reviews: [],
    badge: "sale",
    inventory: 25,
    sku: "PAS-011",
    vendor: "VisionPro",
    featured: false,
  },
  {
    id: "prod-12",
    handle: "denim-jacket",
    title: "Vintage Wash Denim Jacket",
    description: "Iconic denim jacket with a vintage wash finish. Features a classic fit with chest pockets, adjustable button cuffs, and a comfortable cotton-poly blend. A wardrobe staple for every season.",
    price: 110,
    currency: "USD",
    images: [
      { id: "img-12-1", src: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80", alt: "Denim Jacket" },
      { id: "img-12-2", src: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&q=80", alt: "Denim Jacket Back" },
    ],
    category: "Jackets",
    collectionHandle: "mens-clothing",
    tags: ["denim", "jacket", "casual", "vintage"],
    options: [
      { id: "opt-19", name: "Size", values: ["XS", "S", "M", "L", "XL", "XXL"] },
    ],
    variants: [
      { id: "var-34", name: "S", value: "S", available: true },
      { id: "var-35", name: "M", value: "M", available: true },
      { id: "var-36", name: "L", value: "L", available: true },
    ],
    rating: 4.7,
    reviewCount: 189,
    reviews: [],
    badge: "bestseller",
    inventory: 30,
    sku: "VWD-012",
    vendor: "Denim Works",
    featured: true,
  },
];

export function getProductByHandle(handle: string): Product | undefined {
  return products.find((p) => p.handle === handle);
}

export function getProductsByCollection(collectionHandle: string): Product[] {
  if (collectionHandle === "new-arrivals") {
    return products.filter((p) => p.badge === "new");
  }
  if (collectionHandle === "sale") {
    return products.filter((p) => p.badge === "sale" || p.compareAtPrice);
  }
  return products.filter((p) => p.collectionHandle === collectionHandle);
}

export function getCollectionByHandle(handle: string): Collection | undefined {
  return collections.find((c) => c.handle === handle);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase();
  return products.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some((t) => t.includes(q)) ||
      p.category.toLowerCase().includes(q)
  );
}

export function formatPrice(price: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
  }).format(price);
}
