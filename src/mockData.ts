import type { Product } from "./types";

export const FULL_PRODUCTS: Product[] = [
  { id: "p1", name: "Wireless Bluetooth Earbuds Pro", category: "Electronics", myPrice: 1500, recommendedPrice: 1500, status: "stable" },
  { id: "p2", name: "Smart Watch Series 7 (Clone)", category: "Wearables", myPrice: 2200, recommendedPrice: 2450, status: "low" },
  { id: "p3", name: "Mechanical Gaming Keyboard", category: "Accessories", myPrice: 3500, recommendedPrice: 3500, status: "stable" },
  { id: "p4", name: "High-Speed USB-C Cable 2m", category: "Peripherals", myPrice: 450, recommendedPrice: 520, status: "competitive" },
  { id: "p5", name: "Ergonomic Office Chair M3", category: "Furniture", myPrice: 12000, recommendedPrice: 12000, status: "stable" },
  { id: "p6", name: "Noise Cancelling Headphones", category: "Electronics", myPrice: 5500, recommendedPrice: 5800, status: "competitive" },
  { id: "p7", name: "Portable SSD 1TB", category: "Electronics", myPrice: 8900, recommendedPrice: 8900, status: "stable" },
  { id: "p8", name: "RGB Gaming Mouse", category: "Accessories", myPrice: 1200, recommendedPrice: 1350, status: "low" },
  { id: "p9", name: "LED Desk Lamp with Qi Charger", category: "Furniture", myPrice: 2500, recommendedPrice: 2500, status: "stable" },
  { id: "p10", name: "4K Webcam Pro", category: "Electronics", myPrice: 4200, recommendedPrice: 4600, status: "competitive" },
  // Adding more to reach ~146 as requested
  ...Array.from({ length: 136 }, (_, i) => ({
    id: `p${i + 11}`,
    name: `Premium ${["Tech", "Office", "Home", "Gadget"][i % 4]} Item #${i + 11}`,
    category: ["Electronics", "Furniture", "Wearables", "Accessories"][i % 4],
    myPrice: Math.floor(Math.random() * 5000) + 100,
    recommendedPrice: Math.floor(Math.random() * 5000) + 100,
    status: ["stable", "competitive", "low"][Math.floor(Math.random() * 3)] as any
  }))
];
