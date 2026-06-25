import { useState, useMemo, useRef } from 'react';
import { Sparkles, Play, TrendingUp } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PORTFOLIO_PROJECTS, CATEGORIES } from '../../constants/portfolio';
import GlowingCard from '../ui/GlowingCard';
import BeforeAfterSlider from './BeforeAfterSlider';

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'start 40%'],
  });
  const fadeUp = useTransform(scrollYProgress, [0, 1], [30, 0]);
  const fadeOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const filteredPortfolio = useMemo(() => {
    if (activeCategory === 'All') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section ref={sectionRef} className="py-32 px-6 max-w-7xl mx-auto">
      <motion.div style={{ y: fadeUp, opacity: fadeOpacity }} className="flex flex-col md:flex-row md:items-end justify-between mb-20">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-white/5 text-white/70 border border-white/10 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest mb-6">
            <Sparkles className="w-3.5 h-3.5" /> Portfolio
          </div>
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-white">
            Our Viral Case Studies.
          </h2>
        </div>
        <div className="flex flex-wrap gap-2 mt-6 md:mt-0 bg-zinc-900/60 border border-white/10 p-2 rounded-full backdrop-blur-sm">
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-white text-black shadow-lg'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPortfolio.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
          >
            <GlowingCard>
              <div className="group bg-zinc-900/40 border border-white/10 rounded-2xl overflow-hidden hover:border-white/30 transition-all duration-500 hover:-translate-y-2">
                <div className="relative aspect-[4/3] bg-zinc-950 overflow-hidden">
                  <img src={project.thumbnail} alt={project.title}
                    className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="w-16 h-16 rounded-full bg-white/90 text-black flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform backdrop-blur-sm">
                      <Play className="w-6 h-6 fill-black translate-x-0.5" />
                    </div>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 bg-black/60 backdrop-blur-xl border border-white/15 text-[10px] font-bold uppercase tracking-wider text-slate-200 rounded-full">{project.client}</span>
                  </div>
                </div>
                <div className="p-6 border-t border-white/5">
                  <div className="flex justify-between items-center mb-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${project.tagColor}`}>{project.category}</span>
                    <span className="text-xs text-white/70 font-bold flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" /> {project.stats}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-4 group-hover:text-white/80 transition-all duration-300">{project.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.highlights.map((h, i) => (
                      <span key={i} className="text-[10px] bg-white/5 text-slate-400 px-3 py-1 rounded-lg border border-white/5 hover:border-white/20 hover:text-white transition-all duration-300">{h}</span>
                    ))}
                  </div>
                </div>
              </div>
            </GlowingCard>
          </motion.div>
        ))}
      </div>

      <BeforeAfterSlider />
    </section>
  );
}
