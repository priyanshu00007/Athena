import { useRef } from 'react';
import { Play, CalendarCheck, Sparkles } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';



interface HeroSectionProps {
  navigateTo: (tab: string) => void;
  calendlyUrl: string;
}

export default function HeroSection({ navigateTo, calendlyUrl }: HeroSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      <motion.div style={{ y, opacity }} className="max-w-7xl mx-auto text-center relative z-10 flex flex-col items-center">
        <div className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/10 px-5 py-2.5 rounded-full mb-10 backdrop-blur-sm">
          <Sparkles className="w-3.5 h-3.5 text-white/60" />
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-white/60">
            Used by top 1% founders. Loved by developers.
          </span>
        </div>

        <h1 className="text-[clamp(2.5rem,8vw,8rem)] font-black tracking-[-0.04em] leading-[0.85] text-white max-w-6xl mb-6">
          Your Vision{' '}
          <span className="text-white/70 italic font-serif font-normal tracking-[-0.02em] inline-block hover:tracking-[0.01em] transition-all duration-500">
            Our Digital Reality.
          </span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-slate-500 max-w-2xl mb-14 font-medium leading-relaxed">
          We turn bold ideas into high-converting designs{' '}
          and retention-focused video that scales your creator brand instantly.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md px-6">
          <a
            href={calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-9 py-4 rounded-full font-semibold text-sm bg-white text-black hover:bg-white/90 transition-all duration-300 flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(255,255,255,0.08)] transform hover:scale-105 active:scale-95"
          >
            Schedule a Call
            <div className="w-6 h-6 rounded-full bg-black/10 flex items-center justify-center">
              <CalendarCheck className="w-3.5 h-3.5" />
            </div>
          </a>
          <button
            onClick={() => navigateTo('portfolio')}
            className="w-full sm:w-auto px-9 py-4 rounded-full font-semibold text-sm bg-white/[0.04] hover:bg-white/10 text-slate-300 border border-white/10 transition-all duration-300 flex items-center justify-center gap-3 hover:scale-105 active:scale-95"
          >
            View Our Showreel <Play className="w-4 h-4 text-white/60" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
