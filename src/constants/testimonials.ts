export interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  text: string;
  viewsGained: string;
  tag: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Cody Sanchez",
    role: "Founder, Contrarian Thinking",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop",
    text: "Athena revolutionized our organic video content! Our average view-time leaped by 70%, and we grew our overall subscriber base by 240,000 within exactly 45 days. Absolute legends.",
    viewsGained: "18.2 Million Views",
    tag: "Viral Scale"
  },
  {
    name: "Iman Gadzhi Partner",
    role: "Head of Marketing, AgencyFlo",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
    text: "The UGC Ads they produced for us hit a 4.9x ROAS on TikTok right out of the gate. We've scaled our ad spend to $80k/month without any drop in profitability. High-end visual art that converts.",
    viewsGained: "$380k Profit Generated",
    tag: "High ROAS"
  },
  {
    name: "Nate O'Brien",
    role: "Financial Creator (1.3M+ Subs)",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop",
    text: "I used to spend 20 hours editing my own videos. Letting Athena take over let me focus entirely on scripting and business. The quality actually went UP, and retention is the highest it's ever been.",
    viewsGained: "+4.1M Monthly Views",
    tag: "Automation"
  },
  {
    name: "Sarah Jenkins",
    role: "CMO, GlowSkin Skincare",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
    text: "Our brand looked cheap on TikTok until Athena built a custom design token strategy for us. We now look like a multi-million dollar luxury cosmetic brand. Best investment of the entire year.",
    viewsGained: "+114% Sales Jump",
    tag: "Premium Rebrand"
  }
];
