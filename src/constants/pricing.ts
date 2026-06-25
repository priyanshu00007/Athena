export interface PricingPlan {
  name: string;
  badge: string;
  priceMonthly: number;
  priceYearly: number;
  description: string;
  features: string[];
  popular: boolean;
  color: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "The Growth Accelerator",
    badge: "Most Popular for Solo Creators",
    priceMonthly: 1499,
    priceYearly: 1199,
    description: "Perfect for fast-growing creators looking to dominate TikTok, Reels, and Shorts with elite-level visual storytelling.",
    features: [
      "12 Custom Videos per Month",
      "Viral Script Assistance & Strategy Docs",
      "Elite Kinetic Typography & Sound Design",
      "Unlimited Revisions (24hr Turnaround)",
      "High-converting A/B Tested Thumbnails",
      "Dedicated Slack Channel & Project Manager"
    ],
    popular: true,
    color: "indigo-600"
  },
  {
    name: "The Omnipresent Machine",
    badge: "Perfect for Agencies & Brands",
    priceMonthly: 3499,
    priceYearly: 2799,
    description: "A complete end-to-end multi-channel organic growth system designed to establish absolute authority in your industry.",
    features: [
      "30 Custom Videos per Month",
      "Complete Showreels & Repurposed Long-Form",
      "High-Converting Hooks & Psychological Triggers",
      "Animated 3D Visual Assets & Illustrations",
      "4 Custom UGC Campaign Ads Included",
      "Strategic Analytics Reporting & Growth Advisory"
    ],
    popular: false,
    color: "purple-600"
  },
  {
    name: "Enterprise Viral Dominance",
    badge: "Custom High-End Solutions",
    priceMonthly: 7999,
    priceYearly: 6399,
    description: "Custom film crews, top 1% directors, and Hollywood level motion graphics designed to build a generation-defining brand.",
    features: [
      "Unlimited Raw Footage Splicing",
      "Hollywood Grade Motion FX & Color Grading",
      "Full Creator Ecosystem Orchestration",
      "Personalized Sound Brand Signature Design",
      "Bi-Weekly Strategy Consulting with Founders",
      "Priority Same-Day Express Delivery"
    ],
    popular: false,
    color: "rose-600"
  }
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How long does it take to deliver a completed video?",
    answer: "For our Growth Accelerator and Omnipresent plans, the average turnaround time is 24 to 48 hours for the first high-fidelity draft. Revisions are usually completed in under 12 hours!"
  },
  {
    question: "Do you write scripts and generate hooks or just edit?",
    answer: "We do both! We believe editing is only as good as the script structural flow. We provide psychologically-proven script outlines, viral visual hooks, and continuous visual pacing strategies to make sure your audience doesn't drop off."
  },
  {
    question: "Can we supply raw camera footage from any device?",
    answer: "Yes! Whether you record on a professional RED camera, a mirrorless Sony camera, or a modern high-end iPhone, we color-grade, denoise, and adapt the raw assets to fit pristine social standards."
  },
  {
    question: "What is your refund or satisfaction policy?",
    answer: "We offer unlimited revisions to ensure you are 100% in love with the visual aesthetics. If within the first 14 days you feel our workflow doesn't match your goals, we'll provide a full refund with zero questions asked."
  }
];
