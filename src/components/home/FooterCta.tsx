import { CalendarCheck, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { CALENDLY_URL } from '../../constants/navigation';
import ScrollFade from '../ui/ScrollFade';

interface FooterCtaProps {
  navigateTo: (tab: string) => void;
}

export default function FooterCta({ navigateTo }: FooterCtaProps) {
  return (
    <ScrollFade className="py-24 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative rounded-[48px] bg-white/5 border border-white/10 overflow-hidden p-8 sm:p-20 text-center group"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_0%,transparent_60%)] group-hover:opacity-75 transition-opacity duration-500" />
        <div className="absolute inset-0 rounded-[48px] border border-white/5 group-hover:border-white/20 transition-all duration-500" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest px-6 py-3 bg-white/10 text-white border border-white/20 rounded-full mb-8 inline-block backdrop-blur-sm">
            Let's Build Viral Content Together
          </span>
          <h3 className="text-4xl sm:text-7xl font-black text-white tracking-tighter leading-none mb-8">
            Let's Jam and scale your creator brand.
          </h3>
          <p className="text-slate-300 text-lg sm:text-xl mb-12 max-w-xl mx-auto font-medium">
            Stop letting amateur editing choke your reach. Lock in a custom retention system backed by continuous strategy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer"
              className="w-full sm:w-auto px-10 py-5 bg-white text-black hover:bg-zinc-200 transition-all rounded-full font-bold text-base shadow-2xl flex items-center justify-center gap-2 transform hover:scale-105 active:scale-95">
              Schedule a Call <CalendarCheck className="w-5 h-5" />
            </a>
            <button onClick={() => navigateTo('pricing')}
              className="w-full sm:w-auto px-10 py-5 bg-white/10 hover:bg-white/20 text-white rounded-full font-bold text-base border border-white/10 transition-all flex items-center justify-center gap-2 backdrop-blur-sm transform hover:scale-105 active:scale-95">
              Explore Our Plans <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.div>
    </ScrollFade>
  );
}
