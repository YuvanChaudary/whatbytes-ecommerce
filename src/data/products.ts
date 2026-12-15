import { Product, ProductCategory } from "@/types/product";

export const CATEGORIES: Array<"All" | ProductCategory> = [
  "All",
  "Electronics",
  "Clothing",
  "Home",
];

export const BRANDS: string[] = [
  "All",
  "Apple",
  "Sony",
  "Nike",
  "Ray-Ban",
  "Nordace",
  "Dyson",
  "Breville",
  "Muji",
];

export const MAX_PRICE_SLIDER = 1000;

export const products: Product[] = [
  {
    id: "running-shoes",
    title: "Running Shoes",
    price: 99,
    category: "Clothing",
    brand: "Nike",
    description:
      "Lightweight breathable mesh running shoes engineered with responsive foam cushioning for daily road training and all-day comfort.",
    image: "/images/products/running-shoes.svg",
    images: [
      "/images/products/running-shoes.svg",
      "/images/products/backpack.svg",
      "/images/products/t-shirt.svg",
    ],
    rating: 4.6,
    reviewCount: 128,
    specs: [
      "Breathable engineered knit upper",
      "Dual-density responsive midsole",
      "High-traction rubber outsole",
      "Weight: 245g (Men's 9)",
    ],
    reviews: [
      {
        id: "r-1",
        author: "Aarav M.",
        rating: 5,
        date: "2026-11-12",
        comment: "Super light and cushioned right out of the box. Great value for $99.",
      },
      {
        id: "r-2",
        author: "Priya S.",
        rating: 4,
        date: "2026-10-28",
        comment: "Comfortable for 5k runs and everyday walking.",
      },
    ],
  },
  {
    id: "wireless-headphones",
    title: "Wireless Headphones",
    price: 149,
    category: "Electronics",
    brand: "Sony",
    description:
      "Over-ear Bluetooth headphones featuring active noise cancellation, 40-hour battery life, and crisp balanced studio acoustics.",
    image: "/images/products/wireless-headphones.svg",
    images: [
      "/images/products/wireless-headphones.svg",
      "/images/products/smartwatch.svg",
      "/images/products/smartphone.svg",
    ],
    rating: 4.8,
    reviewCount: 214,
    specs: [
      "Hybrid Active Noise Cancellation",
      "Up to 40 hours battery with USB-C fast charge",
      "Bluetooth 5.3 multipoint pairing",
      "Memory-foam acoustic ear cushions",
    ],
    reviews: [
      {
        id: "r-3",
        author: "Rohan K.",
        rating: 5,
        date: "2026-11-20",
        comment: "Blocks out office noise effortlessly and the battery lasts all week.",
      },
      {
        id: "r-4",
        author: "Elena T.",
        rating: 5,
        date: "2026-11-04",
        comment: "Clean vocals and punchy bass without feeling heavy on the ears.",
      },
    ],
  },
  {
    id: "backpack",
    title: "Backpack",
    price: 129,
    category: "Clothing",
    brand: "Nordace",
    description:
      "Structured everyday commuter backpack with a padded 16-inch laptop sleeve, water-resistant exterior, and hidden quick-access pocket.",
    image: "/images/products/backpack.svg",
    images: [
      "/images/products/backpack.svg",
      "/images/products/running-shoes.svg",
      "/images/products/sunglasses.svg",
    ],
    rating: 4.5,
    reviewCount: 96,
    specs: [
      "22L structured daily capacity",
      "Padded 16-inch laptop compartment",
      "Water-repellent ballistic weave",
      "Ergonomic luggage pass-through strap",
    ],
    reviews: [
      {
        id: "r-5",
        author: "Kabir V.",
        rating: 5,
        date: "2026-11-15",
        comment: "Keeps its shape even when half empty. Fits my MacBook and charger easily.",
      },
    ],
  },
  {
    id: "smartwatch",
    title: "Smartwatch",
    price: 249,
    category: "Electronics",
    brand: "Apple",
    description:
      "Always-on OLED fitness and notification smartwatch with heart-rate tracking, GPS workout telemetry, and 50m water resistance.",
    image: "/images/products/smartwatch.svg",
    images: [
      "/images/products/smartwatch.svg",
      "/images/products/wireless-headphones.svg",
      "/images/products/smartphone.svg",
    ],
    rating: 4.7,
    reviewCount: 183,
    specs: [
      "1.9-inch bright OLED Retina display",
      "Built-in GPS & optical heart-rate sensor",
      "50m swim-proof aluminum case",
      "Fast magnetic wireless charging",
    ],
    reviews: [
      {
        id: "r-6",
        author: "Neha P.",
        rating: 5,
        date: "2026-11-29",
        comment: "Screen visibility outdoors is awesome and fitness tracking feels spot on.",
      },
    ],
  },
  {
    id: "sunglasses",
    title: "Sunglasses",
    price: 149,
    category: "Clothing",
    brand: "Ray-Ban",
    description:
      "Classic polarized acetate sunglasses offering 100% UVA/UVB protection with anti-reflective lenses and lightweight all-day fit.",
    image: "/images/products/sunglasses.svg",
    images: [
      "/images/products/sunglasses.svg",
      "/images/products/backpack.svg",
      "/images/products/t-shirt.svg",
    ],
    rating: 4.4,
    reviewCount: 74,
    specs: [
      "Polarized glare-reducing lenses",
      "100% UVA & UVB protection",
      "Hand-finished acetate frame",
      "Includes hard protective case & cloth",
    ],
    reviews: [
      {
        id: "r-7",
        author: "Dev R.",
        rating: 4,
        date: "2026-10-19",
        comment: "Timeless matte frame and crystal-clear polarization while driving.",
      },
    ],
  },
  {
    id: "digital-camera",
    title: "Digital Camera",
    price: 499,
    category: "Electronics",
    brand: "Sony",
    description:
      "Compact 24.2MP APS-C mirrorless camera with fast hybrid autofocus, 4K video capture, and crisp low-light performance.",
    image: "/images/products/digital-camera.svg",
    images: [
      "/images/products/digital-camera.svg",
      "/images/products/smartphone.svg",
      "/images/products/wireless-headphones.svg",
    ],
    rating: 4.8,
    reviewCount: 112,
    specs: [
      "24.2MP APS-C Exmor CMOS sensor",
      "4K UHD 30fps video recording",
      "Real-time Eye Autofocus",
      "Wi-Fi & USB-C instant transfer",
    ],
    reviews: [
      {
        id: "r-8",
        author: "Maya L.",
        rating: 5,
        date: "2026-11-08",
        comment: "Autofocus locks instantaneously and images look razor sharp.",
      },
    ],
  },
  {
    id: "t-shirt",
    title: "T-shirt",
    price: 29,
    category: "Clothing",
    brand: "Nike",
    description:
      "Soft heavyweight combed organic cotton crewneck t-shirt with a tailored modern drape and pre-shrunk finish.",
    image: "/images/products/t-shirt.svg",
    images: [
      "/images/products/t-shirt.svg",
      "/images/products/running-shoes.svg",
      "/images/products/backpack.svg",
    ],
    rating: 4.3,
    reviewCount: 165,
    specs: [
      "100% combed organic cotton (220 GSM)",
      "Pre-shrunk relaxed tailored cut",
      "Reinforced ribbed collar",
      "Machine washable, colorfast dye",
    ],
    reviews: [
      {
        id: "r-9",
        author: "Samir J.",
        rating: 4,
        date: "2026-11-02",
        comment: "Great fabric weight for the price—holds its collar after washing.",
      },
    ],
  },
  {
    id: "smartphone",
    title: "Smartphone",
    price: 699,
    category: "Electronics",
    brand: "Apple",
    description:
      "Edge-to-edge Super Retina display smartphone powered by an ultra-efficient flagship chip, dual 48MP camera system, and all-day battery.",
    image: "/images/products/smartphone.svg",
    images: [
      "/images/products/smartphone.svg",
      "/images/products/smartwatch.svg",
      "/images/products/wireless-headphones.svg",
    ],
    rating: 4.1,
    reviewCount: 342,
    featured: true,
    specs: [
      "6.3-inch OLED ProMotion display",
      "48MP main + ultra-wide dual camera",
      "256GB NVMe storage & 5G connectivity",
      "Aerospace-grade aluminum chassis",
    ],
    reviews: [
      {
        id: "r-10",
        author: "Ananya G.",
        rating: 5,
        date: "2026-12-01",
        comment: "Blazing fast performance, vivid screen, and reliable two-day battery.",
      },
      {
        id: "r-11",
        author: "Chris D.",
        rating: 4,
        date: "2026-11-18",
        comment: "Camera quality in low light is remarkable.",
      },
    ],
  },
  {
    id: "minimalist-desk-lamp",
    title: "Minimalist Desk Lamp",
    price: 79,
    category: "Home",
    brand: "Muji",
    description:
      "Warm architectural LED table lamp with stepless touch dimming, glare-free matte shade, and weighted brushed metal base.",
    image: "/images/products/desk-lamp.svg",
    images: [
      "/images/products/desk-lamp.svg",
      "/images/products/air-purifier.svg",
      "/images/products/espresso-maker.svg",
    ],
    rating: 4.6,
    reviewCount: 89,
    specs: [
      "2700K–4500K stepless warm-to-neutral LED",
      "Touch-capacitive dimmer base",
      "Matte polycarbonate diffuser",
      "Energy-efficient 9W output",
    ],
    reviews: [
      {
        id: "r-12",
        author: "Isha N.",
        rating: 5,
        date: "2026-11-22",
        comment: "Adds a calm warm glow to my study desk without any flicker.",
      },
    ],
  },
  {
    id: "smart-air-purifier",
    title: "Smart Air Purifier",
    price: 199,
    category: "Home",
    brand: "Dyson",
    description:
      "Whisper-quiet HEPA H13 air purifier that captures 99.97% of fine allergens and dust with real-time air quality sensing.",
    image: "/images/products/air-purifier.svg",
    images: [
      "/images/products/air-purifier.svg",
      "/images/products/desk-lamp.svg",
      "/images/products/espresso-maker.svg",
    ],
    rating: 4.7,
    reviewCount: 141,
    specs: [
      "True HEPA H13 + activated carbon filter",
      "Covers rooms up to 420 sq. ft.",
      "Ultra-quiet 22 dB night sleep mode",
      "Automatic particulate sensor",
    ],
    reviews: [
      {
        id: "r-13",
        author: "Vikram B.",
        rating: 5,
        date: "2026-11-27",
        comment: "Noticeably fresher air in the bedroom and completely silent on night mode.",
      },
    ],
  },
  {
    id: "espresso-coffee-maker",
    title: "Espresso Coffee Maker",
    price: 349,
    category: "Home",
    brand: "Breville",
    description:
      "Compact 15-bar stainless steel espresso machine with PID temperature control and commercial-style microfoam steam wand.",
    image: "/images/products/espresso-maker.svg",
    images: [
      "/images/products/espresso-maker.svg",
      "/images/products/desk-lamp.svg",
      "/images/products/air-purifier.svg",
    ],
    rating: 4.9,
    reviewCount: 207,
    specs: [
      "15-bar Italian pump with PID control",
      "3-second ThermoJet heat-up",
      "54mm stainless steel portafilter",
      "Articulated microfoam steam wand",
    ],
    reviews: [
      {
        id: "r-14",
        author: "Meera C.",
        rating: 5,
        date: "2026-12-03",
        comment: "Pulls rich crema shots in under a minute. Best kitchen upgrade!",
      },
    ],
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
