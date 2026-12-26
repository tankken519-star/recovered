export type TankProduct = {
  capacity: string;
  desc: string;
  price: string;
  popular: boolean;
};

export const tankProducts: TankProduct[] = [
  { capacity: "1,000L", desc: "Ideal for small households and apartments", price: "KSh 5,500", popular: false },
  { capacity: "1,500L", desc: "Perfect for growing homes with moderate daily usage", price: "KSh 8,250", popular: false },
  { capacity: "2,000L", desc: "Great for medium homes and small businesses", price: "KSh 11,000", popular: true },
  { capacity: "2,500L", desc: "Reliable storage for larger families", price: "KSh 13,750", popular: false },
  { capacity: "3,000L", desc: "Suitable for larger homes and institutions", price: "KSh 16,500", popular: false },
  { capacity: "4,000L", desc: "Strong mid-size solution for homes and farms", price: "KSh 22,000", popular: false },
  { capacity: "5,000L", desc: "Commercial grade for schools and farms", price: "KSh 27,500", popular: true },
  { capacity: "6,000L", desc: "High-capacity option for consistent supply needs", price: "KSh 33,000", popular: false },
  { capacity: "8,000L", desc: "Large-capacity storage for heavy daily demand", price: "KSh 42,500", popular: false },
  { capacity: "10,000L", desc: "Industrial capacity for large-scale needs", price: "KSh 49,500", popular: true },
  { capacity: "16,000L", desc: "Large-scale storage for institutions and farms", price: "KSh 69,500", popular: false },
  { capacity: "20,000L", desc: "Maximum-capacity storage for industrial use", price: "KSh 98,500", popular: false },
];

export const featuredTankProducts = tankProducts.filter((product) => product.popular);

export const tankUsageTags: Record<string, string[]> = {
  "1,000L": ["Household use", "Starter storage"],
  "1,500L": ["Growing home", "Apartment block"],
  "2,000L": ["Family home", "Small business"],
  "2,500L": ["Larger family", "Daily backup"],
  "3,000L": ["Institution", "Large home"],
  "4,000L": ["Farm use", "Home compound"],
  "5,000L": ["School use", "Farm supply"],
  "6,000L": ["Consistent demand", "Project support"],
  "8,000L": ["Heavy daily use", "Commercial site"],
  "10,000L": ["Industrial need", "Large project"],
  "16,000L": ["Institutional storage", "Farm operations"],
  "20,000L": ["Industrial storage", "High-volume demand"],
};
