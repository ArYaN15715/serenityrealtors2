export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  priceLabel: string;
  priceRaw?: number;
  area: string;
  type: "Apartment" | "Plot" | "Villa" | "Commercial";
  reraApproved: boolean;
  investmentHighlight: string;
  image: string;
  beds: number;
  baths: number;
  amenities: string[];
  tag?: string;
  verified?: boolean;
  views?: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  location: string;
  googleReview: boolean;
}

export interface LocationArea {
  name: string;
  priceRange: string;
  type: string;
  highlight: string;
}

export interface TrustStat {
  value: string;
  label: string;
  icon: string;
}

export interface WhyChooseItem {
  icon: string;
  title: string;
  description: string;
}
