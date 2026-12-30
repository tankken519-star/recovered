export type TankProduct = {
  capacity: string;
  desc: string;
  price: string;
  popular: boolean;
};

export const tankProducts: TankProduct[] = [
  { capacity: "1,000L", desc: "Ideal for small households and apartments", price: "KSh 6,500", popular: false },
  { capacity: "2,000L", desc: "Great for medium homes and small businesses", price: "KSh 10,500", popular: true },
  { capacity: "3,000L", desc: "Suitable for larger homes and institutions", price: "KSh 14,500", popular: false },
  { capacity: "4,000L", desc: "Strong mid-size solution for homes and farms", price: "KSh 18,500", popular: false },
  { capacity: "5,000L", desc: "Commercial grade for schools and farms", price: "KSh 24,500", popular: true },
  { capacity: "6,000L", desc: "High-capacity option for consistent supply needs", price: "KSh 27,500", popular: false },
  { capacity: "8,000L", desc: "Large-capacity storage for heavy daily demand", price: "KSh 32,500", popular: false },
  { capacity: "10,000L", desc: "Industrial capacity for large-scale needs", price: "KSh 45,500", popular: true },
  { capacity: "16,000L", desc: "Large-scale storage for institutions and farms", price: "KSh 67,500", popular: false },
  { capacity: "20,000L", desc: "Maximum-capacity storage for industrial use", price: "KSh 98,500", popular: false },
  { capacity: "24,000L", desc: "Maximum-capacity storage for industrial use", price: "KSh 135,000", popular: false },
];

export const featuredTankProducts = tankProducts.filter((product) => product.popular);

export const tankUsageTags: Record<string, string[]> = {
  "1,000L": ["Household use", "Starter storage"],
  "2,000L": ["Family home", "Small business"],
  "3,000L": ["Institution", "Large home"],
  "4,000L": ["Farm use", "Home compound"],
  "5,000L": ["School use", "Farm supply"],
  "6,000L": ["Consistent demand", "Project support"],
  "8,000L": ["Heavy daily use", "Commercial site"],
  "10,000L": ["Industrial need", "Large project"],
  "16,000L": ["Institutional storage", "Farm operations"],
  "20,000L": ["Industrial storage", "High-volume demand"],
  "24,000L": ["Industrial storage", "High-volume demand"],
};
