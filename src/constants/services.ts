export interface Service {
  id: string;
  title: string;
  tag: string;
  description: string;
  metrics: string;
  color: string;
  bgPattern: string;
  icon: string;
}

export const SERVICES: Service[] = [
  {
    id: "reels",
    title: "Retention Reels",
    tag: "Social Growth",
    description: "High-paced, attention-grabbing vertical video with custom sound design, color grading, and dynamic kinetic typography that forces users to stop scrolling.",
    metrics: "+340% Avg Retention",
    color: "from-pink-500 to-rose-500",
    bgPattern: "radial-gradient(circle at top right, rgba(244, 63, 94, 0.15), transparent)",
    icon: "\uD83C\uDFAC"
  },
  {
    id: "ugc",
    title: "High-Converting UGC Ads",
    tag: "Paid Acquisition",
    description: "Authentic, relatable creator-led commercials built specifically for TikTok, Reels, and YouTube Shorts that convert attention into cold, hard cash.",
    metrics: "4.8x Average ROAS",
    color: "from-purple-500 to-indigo-500",
    bgPattern: "radial-gradient(circle at top right, rgba(99, 102, 241, 0.15), transparent)",
    icon: "\uD83D\uDCB0"
  },
  {
    id: "shorts",
    title: "Viral Shorts Strategy",
    tag: "Algorithm Domination",
    description: "A complete script-to-screen production workflow utilizing psychological hooks, cinematic transitions, and custom 2D illustrations.",
    metrics: "12M+ Combined Views",
    color: "from-cyan-500 to-blue-500",
    bgPattern: "radial-gradient(circle at top right, rgba(6, 182, 212, 0.15), transparent)",
    icon: "\uD83D\uDE80"
  },
  {
    id: "thumbnail",
    title: "3D Click-Bait Thumbnails",
    tag: "CTR Optimization",
    description: "Blender rendering, detailed photo-manipulation, and high-contrast color science designed to double your Click-Through Rate instantly.",
    metrics: "11.4% Average CTR",
    color: "from-amber-500 to-orange-500",
    bgPattern: "radial-gradient(circle at top right, rgba(245, 158, 11, 0.15), transparent)",
    icon: "\uD83C\uDFAF"
  },
  {
    id: "ai-content",
    title: "AI-Enhanced Editing",
    tag: "Next-Gen Tech",
    description: "Leveraging custom AI depth mapping, real-time background replacement, translation overlays, and generative soundscapes to produce high-end content at scale.",
    metrics: "3x Faster Delivery",
    color: "from-emerald-500 to-teal-500",
    bgPattern: "radial-gradient(circle at top right, rgba(16, 185, 129, 0.15), transparent)",
    icon: "\uD83E\uDD16"
  },
  {
    id: "branding",
    title: "Creator Personal Branding",
    tag: "Ecosystem Design",
    description: "Transforming raw creators into absolute media powerhouses with consistent asset kits, visual direction guidelines, custom assets, and sound branding.",
    metrics: "$2.4M Client Revenue",
    color: "from-violet-500 to-purple-500",
    bgPattern: "radial-gradient(circle at top right, rgba(139, 92, 246, 0.15), transparent)",
    icon: "\u2728"
  }
];
