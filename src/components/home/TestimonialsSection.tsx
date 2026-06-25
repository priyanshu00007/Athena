import { Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { TESTIMONIALS } from '../../constants/testimonials';
import GlowingCard from '../ui/GlowingCard';
import ScrollFade from '../ui/ScrollFade';

export default function TestimonialsSection() {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-20"
      >
        <span className="text-xs font-bold uppercase tracking-wider px-4 py-2 bg-white/5 text-white/70 border border-white/10 rounded-full backdrop-blur-sm">
          Client Endorsements
        </span>
        <h3 className="text-4xl sm:text-6xl font-black text-white mt-6 mb-6">
          Loved by Industry Giants.
        </h3>
      </motion.div>

      <ScrollFade className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {TESTIMONIALS.map((t, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <GlowingCard>
              <div className="p-8 rounded-3xl bg-zinc-900/40 border border-white/10 relative overflow-hidden h-full flex flex-col justify-between hover:border-white/20 transition-all duration-500">
                <div>
                  <span className="text-8xl font-serif text-white/5 absolute top-4 left-6 pointer-events-none leading-none">"</span>
                  <div className="flex gap-1.5 mb-8">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-white/30 fill-white/30" />
                    ))}
                  </div>
                  <p className="text-slate-300 text-base leading-relaxed mb-8 relative z-10 italic">"{t.text}"</p>
                </div>
                <div className="flex items-center justify-between pt-8 border-t border-white/5">
                  <div className="flex items-center gap-4">
                    <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full object-cover border-2 border-white/10" loading="lazy" />
                    <div>
                      <div className="text-base font-bold text-white">{t.name}</div>
                      <div className="text-xs text-slate-500">{t.role}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-sm text-white/70 font-bold block">{t.tag}</span>
                    <span className="text-xs text-slate-500 font-semibold">{t.viewsGained}</span>
                  </div>
                </div>
              </div>
            </GlowingCard>
          </motion.div>
        ))}
      </ScrollFade>
    </section>
  );
}
