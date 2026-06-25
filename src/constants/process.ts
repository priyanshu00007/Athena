export interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  delivery: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Viral Scripting & Hook Blueprint",
    subtitle: "Setting the Strategy",
    description: "We analyze your niche and construct a visual storyboard utilizing psychological dopamine-triggers in the first 3 seconds to guarantee massive scroll stop rates.",
    delivery: "48-Hour Storyboard Delivery"
  },
  {
    step: "02",
    title: "Cinematic High-End Assembly",
    subtitle: "The Core Editing",
    description: "Our certified master editors splice the footage, craft flawless seamless zooms, perform precise pacing corrections, and eliminate all fillers for continuous high engagement.",
    delivery: "Continuous Custom Timeline Drafts"
  },
  {
    step: "03",
    title: "Next-Gen Motion FX & Audio Design",
    subtitle: "Polishing & Sound Design",
    description: "We embed custom 3D models, sound design (impacts, risers, ambient texture), kinetic text, custom animations, and automated subtitles matching your brand style.",
    delivery: "Multi-layered Sound Integration"
  },
  {
    step: "04",
    title: "AI Thumbnail & Title Multi-Testing",
    subtitle: "Pre-Release Optimization",
    description: "Our proprietary AI analyses different color combinations, scale ratios, and font layouts to select the thumbnail with the highest predicted Click-Through-Rate (CTR).",
    delivery: "3 Custom A/B Test Options"
  },
  {
    step: "05",
    title: "Publishing Strategy & Multi-Channel Upload",
    subtitle: "Execution & Scaling",
    description: "We format the files optimized for maximum algorithmic pull on TikTok, Reels, and YouTube Shorts and deliver high-converting description templates & tag strategies.",
    delivery: "Ready to Upload Packages"
  }
];
