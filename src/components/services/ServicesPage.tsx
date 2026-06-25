import { Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { SERVICES } from '../../constants/services';
import Badge from '../ui/Badge';



export default function ServicesPage() {
  return (
    <section className="py-16 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-20 reveal"
      >
        <Badge icon={<Star className="w-3.5 h-3.5" />} color="white">What Our Creators Say</Badge>
        <h1 className="text-4xl sm:text-6xl font-black text-white mb-6">What We Build</h1>
        <p className="text-slate-400 max-w-xl mx-auto text-lg">
          A fully realized content workflow tailored for high-ticket clients
          , elite business personalities, and scaled marketing agencies.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
        {SERVICES.map((serv, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="p-8 rounded-3xl bg-zinc-900/40 border border-white/10 space-y-6 hover:border-white/30 transition-all duration-300 hover:-translate-y-2"
          >
            <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center text-2xl">{serv.icon}</div>
            <div>
              <span className="text-xs text-white/60 font-bold uppercase tracking-wider block mb-1">{serv.tag}</span>
              <h3 className="text-2xl font-bold text-white">{serv.title}</h3>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">{serv.description}</p>
            <div className="pt-6 border-t border-white/5 flex items-center justify-between text-xs font-mono">
              <span className="text-slate-500">PROJECTED RETURN:</span>
              <span className="text-white/70 font-bold">{serv.metrics}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-zinc-900/20 border border-white/10 rounded-[32px] p-8 sm:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-6">The Creator Engagement Paradigm.</h3>
            <p className="text-slate-400 text-base leading-relaxed mb-8">A typical standard video loses 60% of the audience in the initial three seconds because of weak visual framing and unoptimized pacing. We correct this drop off pattern.</p>
            <div className="space-y-6">
              {[
                { num: "01", t: "Attention Retaining Hook Framing", d: "Rhythmic keyframing and extreme visual speed transitions matching conversational sub-text." },
                { num: "02", t: "Custom soundscapes", d: "Adding custom low-frequency drops, digital clicks, and atmospheric music overlays." },
                { num: "03", t: "Color science presets", d: "Custom Rec.709 color spectrum tuning matching modern luxury brand templates." }
              ].map((step, idx) => (
                <div key={idx} className="flex gap-4">
                  <span className="text-2xl font-black text-white/60">{step.num}</span>
                  <div>
                    <h4 className="font-bold text-white text-base">{step.t}</h4>
                    <p className="text-sm text-slate-500 mt-1">{step.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="p-8 bg-zinc-950 border border-white/10 rounded-2xl">
            <span className="text-xs text-white/60 font-mono font-bold block mb-6">LIVE WORKFLOW SIMULATION ENGINE</span>
            <div className="space-y-4 font-mono text-xs">
              <div className="p-4 bg-white/5 rounded-lg border-l-2 border-white/30">
                <p className="text-slate-300 font-bold">Input Frame Splice Processing</p>
                <p className="text-slate-500 mt-2">Status: Refined frame bounds & trimmed filler content with zero-loss rendering</p>
              </div>
              <div className="p-4 bg-white/5 rounded-lg border-l-2 border-white/20">
                <p className="text-slate-300 font-bold">Soundscape Mapping Engine</p>
                <p className="text-slate-500 mt-2">Status: Injected sub-bass transitions, background hum removal complete</p>
              </div>
              <div className="p-4 bg-white/5 rounded-lg border-l-2 border-white/10">
                <p className="text-slate-300 font-bold">Automatic Captions Deployment</p>
                <p className="text-slate-500 mt-2">Status: Tracking vocal sync and auto-styling with corporate font presets</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
