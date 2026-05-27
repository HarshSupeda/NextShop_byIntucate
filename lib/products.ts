export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Mechanical Keyboard",
    price: 120,
    description: "Tactile mechanical keyboard with RGB lighting and smooth key response.",
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "2",
    name: "Wireless Mouse",
    price: 65,
    description: "Ergonomic wireless mouse with fast response and long battery life.",
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "3",
    name: "Noise Cancelling Headphones",
    price: 250,
    description: "Over-ear headphones with active noise cancellation and deep sound.",
    image:
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "4",
    name: "4K UHD Monitor",
    price: 320,
    description: "27-inch 4K monitor built for creators, work, and entertainment.",
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "5",
    name: "Smartwatch Pro",
    price: 199,
    description: "Fitness tracking, notifications, and a modern premium design.",
    image:
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "6",
    name: "Studio Microphone",
    price: 145,
    description: "Clear voice recording for podcasts, calls, and content creation.",
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "7",
    name: "Laptop Stand",
    price: 48,
    description: "Minimal aluminum stand for better posture and a cleaner desk.",
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "8",
    name: "Webcam HD",
    price: 79,
    description: "Sharp video quality for meetings, live streaming, and online classes.",
    image:
      "https://www.rawpixel.com/search/webcam",
  },
  {
    id: "9",
    name: "Bluetooth Speaker",
    price: 95,
    description: "Portable speaker with balanced sound and a compact body.",
    image:
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "10",
    name: "Desk Lamp",
    price: 39,
    description: "Soft lighting for workspaces, reading, and late-night study sessions.",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
  },
];

export async function getProductById(id: string): Promise<Product | undefined> {
  return products.find((product) => product.id === id);
}