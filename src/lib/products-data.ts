export interface Product {
  id: string;
  name: string;
  category: "Sneakers" | "Casual" | "Formal" | "Athletic" | "Loafers" | "Sandals";
  price: string;
  originalPrice?: string;
  image: string;
  description: string;
  badge?: "Bestseller" | "New Arrival" | "Trending" | "Limited";
  rating: number;
  reviewsCount: number;
  sizes: number[];
  colors: string[];
}

export const products: Product[] = [
  {
    id: "urban-runner",
    name: "Urban Runner",
    category: "Sneakers",
    price: "Rs. 12,500",
    originalPrice: "Rs. 15,000",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=900&auto=format&fit=crop",
    description: "Lightweight aerodynamic everyday running shoe featuring responsive cushioned sole technology and breathable mesh.",
    badge: "Bestseller",
    rating: 4.9,
    reviewsCount: 128,
    sizes: [39, 40, 41, 42, 43, 44],
    colors: ["Charcoal Black", "Crimson Red", "Pure White"],
  },
  {
    id: "classic-leather",
    name: "Classic Leather Sneaker",
    category: "Casual",
    price: "Rs. 14,800",
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=900&auto=format&fit=crop",
    description: "Handcrafted low-top silhouette made from full-grain supple leather with memory foam footbeds for day-long ease.",
    badge: "Trending",
    rating: 4.8,
    reviewsCount: 94,
    sizes: [40, 41, 42, 43, 44, 45],
    colors: ["Bone White", "Tan Brown", "Matte Black"],
  },
  {
    id: "street-flex",
    name: "Street Flex Knit",
    category: "Sneakers",
    price: "Rs. 11,900",
    originalPrice: "Rs. 13,500",
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=900&auto=format&fit=crop",
    description: "Flexible, ultra-adaptive engineered knit upper designed for urban commutes and dynamic movement.",
    badge: "New Arrival",
    rating: 4.7,
    reviewsCount: 65,
    sizes: [38, 39, 40, 41, 42, 43],
    colors: ["Slate Grey", "Midnight Navy"],
  },
  {
    id: "everyday-comfort",
    name: "Everyday Comfort Trainer",
    category: "Casual",
    price: "Rs. 12,900",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=900&auto=format&fit=crop",
    description: "Designed for those on their feet all day. Soft dual-density sole with arch contouring support.",
    badge: "Bestseller",
    rating: 5.0,
    reviewsCount: 210,
    sizes: [39, 40, 41, 42, 43, 44, 45],
    colors: ["Pastel Cream", "Ash White", "Dusty Olive"],
  },
  {
    id: "minimal-white",
    name: "Minimalist Court White",
    category: "Casual",
    price: "Rs. 13,500",
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=900&auto=format&fit=crop",
    description: "Clean, unbranded, timeless court sneaker that pairs effortlessly with tailored trousers or relaxed denim.",
    badge: "Trending",
    rating: 4.9,
    reviewsCount: 142,
    sizes: [40, 41, 42, 43, 44],
    colors: ["All White", "White / Gum Sole"],
  },
  {
    id: "active-pro",
    name: "Active Pro Velocity",
    category: "Athletic",
    price: "Rs. 16,200",
    originalPrice: "Rs. 18,500",
    image: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?q=80&w=900&auto=format&fit=crop",
    description: "High-performance training sneaker engineered with shock absorbing heel strike and reinforced lateral stability.",
    badge: "Limited",
    rating: 4.8,
    reviewsCount: 88,
    sizes: [40, 41, 42, 43, 44, 45],
    colors: ["Carbon Stealth", "Volt Accent"],
  },
  {
    id: "classic-low",
    name: "Heritage Low Canvas",
    category: "Casual",
    price: "Rs. 9,800",
    image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?q=80&w=900&auto=format&fit=crop",
    description: "Durable organic cotton canvas with vulcanized rubber sole and contrast stitch detailing.",
    rating: 4.6,
    reviewsCount: 76,
    sizes: [38, 39, 40, 41, 42, 43, 44],
    colors: ["Raw Ecru", "Deep Black", "Forest Green"],
  },
  {
    id: "city-walk",
    name: "City Walk Suede Loafer",
    category: "Loafers",
    price: "Rs. 15,900",
    image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=900&auto=format&fit=crop",
    description: "Velvety Italian suede driving loafer crafted for smart casual comfort with flexible studded grip.",
    badge: "New Arrival",
    rating: 4.9,
    reviewsCount: 53,
    sizes: [40, 41, 42, 43, 44],
    colors: ["Sand Beige", "Espresso", "Navy"],
  },
];

export const featuredProducts = products.slice(0, 4);

export const categories = [
  "All",
  "Sneakers",
  "Casual",
  "Athletic",
  "Loafers",
] as const;

export const testimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    location: "Colombo",
    role: "Verified Buyer",
    rating: 5,
    comment: "Absolutely love my Urban Runners! The comfort is out of this world and ordering via WhatsApp was instant and super personal.",
    product: "Urban Runner",
    date: "2 days ago",
  },
  {
    id: 2,
    name: "Daniel Silva",
    location: "Kandy",
    role: "Verified Buyer",
    rating: 5,
    comment: "Great minimalist design, comfortable fit, and the ordering process was so seamless. They helped me pick the right size right away!",
    product: "Minimalist Court White",
    date: "1 week ago",
  },
  {
    id: 3,
    name: "Emily Fernando",
    location: "Galle",
    role: "Verified Buyer",
    rating: 5,
    comment: "Very happy with the customer care and the shoes. The leather feels soft and premium. Will definitely order my next pair here.",
    product: "Classic Leather Sneaker",
    date: "2 weeks ago",
  },
  {
    id: 4,
    name: "Marcus Vance",
    location: "Negombo",
    role: "Verified Buyer",
    rating: 5,
    comment: "Finally a shoe store that doesn't make ordering complicated. Found the pair, clicked WhatsApp, delivered in 2 days. 10/10!",
    product: "Active Pro Velocity",
    date: "3 weeks ago",
  },
];

export const brandValues = [
  {
    id: "quality",
    title: "Quality First",
    description: "Carefully selected materials and reinforced construction built to withstand everyday wear and tear.",
    icon: "ShieldCheck",
  },
  {
    id: "comfort",
    title: "All-Day Comfort",
    description: "Anatomically cushioned footbeds and lightweight soles that keep your feet refreshed from morning to night.",
    icon: "HeartHandshake",
  },
  {
    id: "easy-ordering",
    title: "Instant WhatsApp Ordering",
    description: "No tedious checkouts or account creation. Chat with real people and get custom size recommendations instantly.",
    icon: "MessageSquare",
  },
  {
    id: "fast-delivery",
    title: "Prompt Reliable Service",
    description: "Quick dispatch, careful packaging, and doorstep delivery with friendly post-purchase support.",
    icon: "Truck",
  },
];
