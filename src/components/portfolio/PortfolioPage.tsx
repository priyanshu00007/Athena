import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ScanLine } from 'lucide-react';
import { PORTFOLIO_PROJECTS, CATEGORIES } from '../../constants/portfolio';
import GlowingCard from '../ui/GlowingCard';
import Badge from '../ui/Badge';



export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="py-16 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16 reveal"
      >
        <Badge icon={<ScanLine className="w-3.5 h-3.5" />} color="white">Our Work</Badge>
        <h1 className="text-4xl sm:text-6xl font-black text-white mb-6">Viral Artifacts</h1>
        <p className="text-slate-400 max-w-xl mx-auto text-lg">
          Discover a filterable collection of recent viral campaigns
          , custom TikTok reels, high-ROAS ads, and YouTube short-form videos.
        </p>
      </motion.div>

      <div className="flex justify-center gap-2 mb-16">
        {CATEGORIES.map(category => (
          <button key={category} onClick={() => setActiveCategory(category)}
            className={`px-6 py-3 rounded-full text-xs font-bold uppercase transition-all duration-300 ${
              activeCategory === category
                ? 'bg-white text-black shadow-lg'
                : 'bg-zinc-900 text-slate-400 hover:text-white border border-white/10'
            }`}>{category}</button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
          >
            <GlowingCard>
              <div className="bg-zinc-900/40 border border-white/10 rounded-2xl overflow-hidden hover:border-white/30 transition-all duration-300">
                <div className="aspect-[4/3] bg-zinc-950 relative overflow-hidden group">
                  <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-xl px-3 py-1.5 rounded-lg text-[10px] font-mono border border-white/10 text-white">{project.client}</div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${project.tagColor}`}>{project.category}</span>
                    <span className="text-xs font-bold text-white/70">{project.stats}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-4">{project.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.highlights.map((h, i) => (
                      <span key={i} className="text-[10px] bg-white/5 text-slate-400 px-3 py-1 rounded-lg border border-white/5">{h}</span>
                    ))}
                  </div>
                </div>
              </div>
            </GlowingCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
