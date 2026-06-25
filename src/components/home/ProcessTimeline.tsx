import { Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../../constants/process';
import Badge from '../ui/Badge';
import ScrollFade from '../ui/ScrollFade';

export default function ProcessTimeline() {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-24 reveal">
        <Badge color="white">Step-by-Step Blueprint</Badge>
        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-6xl font-black text-white mt-6 mb-6"
        >
          The Organic Growth Factory.
        </motion.h3>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          How we partner together to automate your short-form system, ensuring absolute professional alignment.
        </p>
      </div>

      <ScrollFade>
        <div className="space-y-16 relative before:absolute before:inset-y-0 before:left-8 sm:before:left-1/2 before:w-[2px] before:bg-gradient-to-b before:from-white/40 before:via-white/20 before:to-transparent">
          {PROCESS_STEPS.map((step, index) => (
            <div key={index} className={`flex flex-col sm:flex-row items-stretch gap-8 relative ${index % 2 === 1 ? 'sm:flex-row-reverse' : ''}`}>
              <motion.div
                className="absolute left-8 sm:left-1/2 -translate-x-1/2 w-14 h-10 rounded-full bg-[#0A0A0F] border-2 border-white/40 flex items-center justify-center text-sm font-bold text-white z-10 shadow-[0_0_20px_rgba(255,255,255,0.15)]"
                animate={{ scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' as const }}
                style={{ borderRadius: '9999px' }}
              >
                {step.step}
              </motion.div>
              <div className="w-full sm:w-1/2 pl-20 sm:pl-0 sm:px-16 flex flex-col justify-center">
                <div className="p-8 rounded-2xl bg-zinc-900/40 border border-white/5 hover:border-white/20 transition-all duration-300 hover:-translate-y-1">
                  <span className="text-xs text-white/60 font-bold uppercase tracking-wider">{step.subtitle}</span>
                  <h4 className="text-xl font-bold text-white mt-3 mb-4">{step.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">{step.description}</p>
                  <div className="flex items-center gap-3 pt-6 border-t border-white/5 text-xs text-slate-500 font-semibold">
                    <Clock className="w-4 h-4 text-white/60" />
                    <span>Guaranteed Deliverable: {step.delivery}</span>
                  </div>
                </div>
              </div>
              <div className="hidden sm:block w-1/2" />
            </div>
          ))}
        </div>
      </ScrollFade>
    </section>
  );
}
