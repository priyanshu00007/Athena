export interface PortfolioProject {
  id: number;
  title: string;
  category: string;
  client: string;
  stats: string;
  thumbnail: string;
  videoSimColor: string;
  tagColor: string;
  highlights: string[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 1,
    title: "The $10M Blueprint Video",
    category: "Reels",
    client: "Alex Hormozi Partner",
    stats: "2.4M Views | 18% Share Rate",
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop",
    videoSimColor: "#1e1b4b",
    tagColor: "bg-indigo-500/20 text-indigo-300",
    highlights: ["Retention Focus", "Kinetic Captions", "Sound Design Peak"]
  },
  {
    id: 2,
    title: "EcoBottle UGC Launch ad",
    category: "UGC Ads",
    client: "EcoBottle Global",
    stats: "5.2x ROAS | 450k Spends",
    thumbnail: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?q=80&w=600&auto=format&fit=crop",
    videoSimColor: "#022c22",
    tagColor: "bg-emerald-500/20 text-emerald-300",
    highlights: ["Problem-Solution Framework", "Natural Acting", "High Hook Rate"]
  },
  {
    id: 3,
    title: "AI Automation Agency Hype",
    category: "Shorts",
    client: "Cognitive Labs",
    stats: "1.1M Views | +45k Leads",
    thumbnail: "https://images.unsplash.com/photo-1618172193763-c511deb635ca?q=80&w=600&auto=format&fit=crop",
    videoSimColor: "#4c0519",
    tagColor: "bg-pink-500/20 text-pink-300",
    highlights: ["3D Elements", "Visual Metaphors", "Ultra Fast Transitions"]
  },
  {
    id: 4,
    title: "GymShark Influencer Campaign",
    category: "Reels",
    client: "Fitness Elite",
    stats: "4.8M Views | +150% Followers",
    thumbnail: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop",
    videoSimColor: "#0369a1",
    tagColor: "bg-sky-500/20 text-sky-300",
    highlights: ["Cinematic Grading", "Beat Synced Transitions", "Hard Cuts"]
  },
  {
    id: 5,
    title: "AI Avatars Explainer Series",
    category: "AI Content",
    client: "SynthHuman AI",
    stats: "890k Views | 94% Ret. Hook",
    thumbnail: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=600&auto=format&fit=crop",
    videoSimColor: "#3b0764",
    tagColor: "bg-purple-500/20 text-purple-300",
    highlights: ["Deepfake Polishing", "Automated Translating", "Synthetic VO Synced"]
  },
  {
    id: 6,
    title: "SaaS Dashboard Launch Teaser",
    category: "Shorts",
    client: "FlowMetrics Inc",
    stats: "1.7M Views | +230% Signups",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop",
    videoSimColor: "#0f172a",
    tagColor: "bg-slate-500/20 text-slate-300",
    highlights: ["High Fidelity Graphics", "Isometric Views", "UI Animations"]
  }
];

export const CATEGORIES = ['All', 'Reels', 'UGC Ads', 'Shorts', 'AI Content'];
