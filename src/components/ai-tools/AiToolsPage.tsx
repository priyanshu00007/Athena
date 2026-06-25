import { motion } from 'framer-motion';
import { Bot, Sparkles, CheckCircle2 } from 'lucide-react';
import Badge from '../ui/Badge';



export default function AiToolsPage() {
  return (
    <section className="py-16 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-20 reveal"
      >
        <Badge icon={<Bot className="w-3.5 h-3.5" />} color="white">AI Suite</Badge>
        <h1 className="text-4xl sm:text-6xl font-black text-white mb-6">Creator AI Suite</h1>
        <p className="text-slate-400 max-w-xl mx-auto text-lg">
          Access simplified mock algorithms we use internally{' '}
          to evaluate color tones, retention, and hook probability.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h3 className="text-2xl sm:text-4xl font-extrabold text-white mb-8">Verify Your Visual Hook Performance.</h3>
          <p className="text-slate-400 text-lg leading-relaxed mb-8">Upload a draft thumbnail image or description, and our integrated neural scoring models will evaluate compliance with current YouTube & TikTok compression standards.</p>
          <div className="p-6 bg-zinc-900/60 border border-white/15 rounded-2xl space-y-4">
            <div className="flex gap-3">
              <CheckCircle2 className="w-5 h-5 text-white/50 shrink-0 mt-0.5" />
              <p className="text-sm text-slate-300 leading-relaxed">Runs dynamic optical color contrast evaluations using modern luminance math models.</p>
            </div>
            <div className="flex gap-3">
              <CheckCircle2 className="w-5 h-5 text-white/40 shrink-0 mt-0.5" />
              <p className="text-sm text-slate-300 leading-relaxed">Computes compliance with the 1/3 scale mobile thumb overlap zones on social feeds.</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-zinc-950 border border-white/10 rounded-3xl p-8 space-y-6"
        >
          <span className="text-xs font-mono text-white/60 tracking-wider block font-bold">VIRAL SCORER WIDGET</span>
          <div className="border-2 border-dashed border-white/10 rounded-2xl p-12 text-center bg-white/5 hover:bg-white/10 transition-all duration-300 cursor-pointer hover:border-white/30 group">
            <Sparkles className="w-16 h-16 text-white/50 mx-auto mb-6 animate-bounce group-hover:scale-110 transition-transform" />
            <p className="text-base font-bold text-white mb-2">Drag & drop your thumbnail image here</p>
            <p className="text-sm text-slate-500">Accepts PNG, JPG, or WEBP. Max size 4MB.</p>
          </div>
          <div className="p-6 bg-zinc-900/50 rounded-xl space-y-3">
            <p className="text-sm text-slate-300 font-bold mb-4">Simulator Scoring Report:</p>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500">Predicted Scroll Hook CTR:</span>
              <span className="text-white/80 font-bold">11.4% (Top tier)</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500">Luminance Contrast score:</span>
              <span className="text-white/70 font-bold">92 / 100</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500">Mobile Thumb Safe Zone:</span>
              <span className="text-white/60 font-bold">98% Compliant</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
