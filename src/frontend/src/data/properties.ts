import type { Property, Testimonial, WhyChooseItem } from "@/types";

type FilterOption = { id: string; label: string };
type WhyChooseItemWithTagline = WhyChooseItem & { tagline: string };

export const budgetFilters: FilterOption[] = [
  { id: "all", label: "All Budgets" },
  { id: "under50", label: "Under ₹50L" },
  { id: "50to1cr", label: "₹50L – 1Cr" },
  { id: "above1cr", label: "Above ₹1Cr" },
];

export const locationFilters: FilterOption[] = [
  { id: "all", label: "All Locations" },
  { id: "bavdhan", label: "Bavdhan" },
  { id: "baner", label: "Baner" },
  { id: "wakad", label: "Wakad" },
  { id: "hinjewadi", label: "Hinjewadi" },
  { id: "kothrud", label: "Kothrud" },
  { id: "balewadi", label: "Balewadi" },
];

export const typeFilters: FilterOption[] = [
  { id: "all", label: "All Types" },
  { id: "Apartment", label: "Apartment" },
  { id: "Plot", label: "Plot" },
  { id: "Villa", label: "Villa" },
];

export const whyChooseItems: WhyChooseItemWithTagline[] = [
  {
    icon: "🛡️",
    title: "Trusted Property Guidance",
    description: "Independent advice with your best interest at heart.",
    tagline: "Independent advice",
  },
  {
    icon: "✅",
    title: "RERA-Approved Projects",
    description: "Only verified, legally-compliant projects.",
    tagline: "Verified & compliant",
  },
  {
    icon: "🤝",
    title: "Expert Negotiation",
    description: "Best pricing secured on your behalf.",
    tagline: "Best price for you",
  },
  {
    icon: "📍",
    title: "Pune West Specialists",
    description: "Deep local knowledge across 7 premium micro-markets.",
    tagline: "7 micro-markets",
  },
];

export const properties: Property[] = [
  {
    id: "bav-001",
    title: "Skyline Residences, Bavdhan",
    location: "Bavdhan, Pune West",
    price: 9500000,
    priceLabel: "\u20b995 Lakhs",
    area: "1,250 sq.ft",
    type: "Apartment",
    reraApproved: true,
    investmentHighlight: "IT hub proximity \u00b7 12% YOY appreciation",
    image: "/assets/generated/hero-pune-premium.dim_1400x900.jpg",
    beds: 3,
    baths: 2,
    amenities: ["Club House", "Swimming Pool", "Gym", "24/7 Security"],
    tag: "Premium",
  },
  {
    id: "ban-002",
    title: "Serene Heights, Baner",
    location: "Baner, Pune West",
    price: 14500000,
    priceLabel: "\u20b91.45 Cr",
    area: "1,750 sq.ft",
    type: "Apartment",
    reraApproved: true,
    investmentHighlight: "High-street access \u00b7 Premium developer",
    image: "/assets/generated/hero-pune-premium.dim_1400x900.jpg",
    beds: 3,
    baths: 3,
    amenities: ["Concierge", "Rooftop Garden", "EV Charging", "Smart Home"],
    tag: "Featured",
  },
  {
    id: "wak-003",
    title: "Emerald Park, Wakad",
    location: "Wakad, Pune West",
    price: 7800000,
    priceLabel: "\u20b978 Lakhs",
    area: "1,050 sq.ft",
    type: "Apartment",
    reraApproved: true,
    investmentHighlight: "Hinjewadi IT Park access \u00b7 Strong rental yield",
    image: "/assets/generated/hero-pune-premium.dim_1400x900.jpg",
    beds: 2,
    baths: 2,
    amenities: ["Co-working Space", "Gym", "Children Play Area", "Security"],
    tag: "Hot Deal",
  },
  {
    id: "hin-004",
    title: "Horizon Plots, Hinjewadi",
    location: "Hinjewadi Phase 3, Pune West",
    price: 6200000,
    priceLabel: "\u20b962 Lakhs",
    area: "2,000 sq.ft",
    type: "Plot",
    reraApproved: true,
    investmentHighlight: "Largest IT Park belt \u00b7 Land value growing fast",
    image: "/assets/generated/hero-pune-premium.dim_1400x900.jpg",
    beds: 0,
    baths: 0,
    amenities: [
      "Gated Community",
      "Wide Roads",
      "Underground Utilities",
      "Parks",
    ],
    tag: "Investment Pick",
  },
  {
    id: "kot-005",
    title: "Royal Villas, Kothrud",
    location: "Kothrud, Pune West",
    price: 28000000,
    priceLabel: "\u20b92.8 Cr",
    area: "3,200 sq.ft",
    type: "Villa",
    reraApproved: true,
    investmentHighlight:
      "Legacy Pune locality \u00b7 Premium lifestyle destination",
    image: "/assets/generated/hero-pune-premium.dim_1400x900.jpg",
    beds: 4,
    baths: 4,
    amenities: [
      "Private Pool",
      "Modular Kitchen",
      "Terrace Garden",
      "Smart Home",
    ],
    tag: "Luxury",
  },
  {
    id: "bal-006",
    title: "Balewadi Grand, Balewadi",
    location: "Balewadi, Pune West",
    price: 11500000,
    priceLabel: "\u20b91.15 Cr",
    area: "1,450 sq.ft",
    type: "Apartment",
    reraApproved: true,
    investmentHighlight: "Sports city hub \u00b7 Metro corridor appreciation",
    image: "/assets/generated/hero-pune-premium.dim_1400x900.jpg",
    beds: 3,
    baths: 2,
    amenities: ["Olympic Pool", "Sports Court", "Clubhouse", "Concierge"],
    tag: "New Launch",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Rajesh Mehta",
    role: "IT Professional, TCS",
    content:
      "Serenity Realtors made my home buying journey completely stress-free. They guided me through every step \u2014 from shortlisting RERA-approved projects to final negotiation. I felt genuinely cared for, not just sold to.",
    rating: 5,
    location: "Baner, Pune",
    googleReview: true,
  },
  {
    id: "t2",
    name: "Priya & Vivek Sharma",
    role: "Homebuyers, Hinjewadi",
    content:
      "We were confused between multiple projects and didn't know who to trust. Serenity Realtors gave us a clear comparison, showed us only verified projects, and helped with loan documentation.",
    rating: 5,
    location: "Wakad, Pune",
    googleReview: true,
  },
  {
    id: "t3",
    name: "Amit Kulkarni",
    role: "Real Estate Investor",
    content:
      "I have invested in 3 plots through Serenity Realtors in the last 2 years. Their market knowledge of Pune West is exceptional \u2014 they know which areas are about to boom.",
    rating: 5,
    location: "Bavdhan, Pune",
    googleReview: true,
  },
  {
    id: "t4",
    name: "Sneha Joshi",
    role: "NRI Homebuyer, USA",
    content:
      "Managing a property purchase from abroad is challenging. Serenity Realtors handled everything remotely with complete transparency \u2014 video walkthroughs, legal document review, and constant updates.",
    rating: 5,
    location: "Kothrud, Pune",
    googleReview: true,
  },
  {
    id: "t5",
    name: "Dr. Sandeep Patil",
    role: "Family Homebuyer",
    content:
      "When we approached Serenity Realtors, we had a budget and a dream. They found us the perfect 3BHK in Balewadi within our exact budget, negotiated the best price, and ensured all RERA paperwork was clear.",
    rating: 5,
    location: "Balewadi, Pune",
    googleReview: true,
  },
];
