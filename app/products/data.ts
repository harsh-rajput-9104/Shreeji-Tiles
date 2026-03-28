import { IMAGES } from "@/lib/images";

export type Product = {
  id: number;
  name: string;
  category: string;
  image: string;
  desc: string;
  badge?: "Premium" | "Popular" | "New" | "Best Value";
  features: string[];
};

export const products: Product[] = [
  {
    id: 1,
    name: "Calacatta Gold Marble Tile",
    category: "Floor Tiles",
    image: IMAGES.products.marble,
    desc: "Luxury marble finish floor tiles with striking gold veins. Perfect for high-end living spaces.",
    badge: "Premium",
    features: ["Scratch & Stain Resistant", "High Gloss Finish", "800x1600 mm Size"]
  },
  {
    id: 2,
    name: "Rustic Wood Look Plank",
    category: "Floor Tiles",
    image: IMAGES.products.wood,
    desc: "Premium wood texture tiles for a warm living space without the high maintenance of real wood.",
    badge: "Popular",
    features: ["Anti-Slip Surface", "Moisture Resistant", "Textured Matte Finish"]
  },
  {
    id: 3,
    name: "Sleek Matt Black Faucet",
    category: "Bathware",
    image: IMAGES.products.blackBath,
    desc: "Designer modern black bathware essentials. Corrosion-resistant and fingerprint-proof.",
    badge: "New",
    features: ["Solid Brass Construction", "Water Saving Aerator", "Matte Black Coat"]
  },
  {
    id: 4,
    name: "Geometric Accent Pattern",
    category: "Designer Tiles",
    image: IMAGES.products.geometric,
    desc: "Unique geometric patterned tiles used for stunning kitchen backsplashes or statement walls.",
    badge: "Popular",
    features: ["Vibrant Ceramic", "Easy to Clean", "300x300 mm Size"]
  },
  {
    id: 5,
    name: "Classic Subway White",
    category: "Wall Tiles",
    image: IMAGES.products.subway,
    desc: "Timeless white subway tiles for bathrooms and kitchens that never go out of style.",
    badge: "Best Value",
    features: ["Beveled Edges", "High Reflectivity", "Classic 75x150 mm"]
  },
  {
    id: 6,
    name: "Terrazzo Grey Hexagon",
    category: "Bathroom Tiles",
    image: IMAGES.products.terrazzo,
    desc: "Stylish hexagon terrazzo tiles ideal for shower floors offering excellent grip.",
    badge: "Premium",
    features: ["Heavy Duty Grip", "Unique Stone Chips", "Modern Geometric Shape"]
  }
];

export const categoryDescriptions: Record<string, string> = {
  "All": "Browse our complete catalog of premium tiles, bathware, and fittings guaranteed to elevate your space.",
  "Floor Tiles": "Durable and stylish flooring options engineered to withstand heavy foot traffic with elegance.",
  "Wall Tiles": "Moisture-resistant, easy-to-clean profiles perfect for kitchens, bathrooms, and general aesthetics.",
  "Bathroom Tiles": "Anti-slip, water-resistant surfaces designed exclusively for safe and beautiful washrooms.",
  "Designer Tiles": "Unique geometries and artistic motifs that serve as the focal point of any room.",
  "Bathware": "Designer faucets, showers, and plumbing essentials from authorized premium collections."
};

export const categories = ["All", ...Object.keys(categoryDescriptions).filter(c => c !== "All")];
