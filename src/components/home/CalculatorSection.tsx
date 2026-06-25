import { useState, useRef } from 'react';
import { Zap } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useCalcResults } from '../../hooks/useCalcResults';
import Badge from '../ui/Badge';
const sliders = [
  { label: "Average Views per Post", unit: "views", min: 5000, max: 250000, step: 5000, color: "white", key: 'followers' as const },
  { label: "Videos Published / Month", unit: "Videos", min: 4, max: 30, step: 1, color: "white", key: 'videosMonth' as const },
  { label: "Conversion Rate to Funnel", unit: "%", min: 0.5, max: 5, step: 0.1, color: "white", key: 'convRate' as const },
  { label: "Product AOV (Average Order Value)", unit: "USD", min: 10, max: 500, step: 10, color: "white", key: 'aov' as const, prefix: "$" },
];

export default function CalculatorSection() {
  const [calcFollowers, setCalcFollowers] = useState(25000);
  const [calcVideosMonth, setCalcVideosMonth] = useState(15);
  const [calcConversionRate, setCalcConversionRate] = useState(1.5);
  const [calcAov, setCalcAov] = useState(99);
  const calcResults = useCalcResults(calcFollowers, calcVideosMonth, calcConversionRate, calcAov);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'start 40%'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);
  const fadeOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const setters = {
    followers: setCalcFollowers,
    videosMonth: setCalcVideosMonth,
    convRate: setCalcConversionRate,
    aov: setCalcAov,
  };
  const values = {
    followers: calcFollowers,
    videosMonth: calcVideosMonth,
    convRate: calcConversionRate,
    aov: calcAov,
  };

  return (
    <section ref={sectionRef} className="py-32 px-6 max-w-7xl mx-auto relative">
      <motion.div style={{ scale, opacity: fadeOpacity }} className="bg-zinc-900/40 border border-white/10 rounded-[40px] p-8 sm:p-16 overflow-hidden relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <Badge icon={<Zap className="w-3.5 h-3.5" />} color="white">Algorithm Projections 2026</Badge>
            <h3 className="text-3xl sm:text-5xl font-black text-white tracking-tight mt-6 mb-6">
              Creator Growth <br />
              <span className="text-white/80">Calculator.</span>
            </h3>
            <p className="text-slate-400 leading-relaxed mb-8 text-lg">
              Select your social stats, post frequency, and business model metrics.
            </p>
            <div className="p-6 rounded-2xl bg-zinc-950/60 border border-white/5 space-y-4 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <Zap className="w-5 h-5 text-white/50" />
                <span className="text-xs text-slate-400 font-bold">ALGORITHMIC MULTIPLIER USED</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">Model factors in hook-retention amplification, platform distribution loops, and multi-channel SEO indexing based on 450M+ views dataset.</p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-zinc-950/50 rounded-3xl border border-white/10 p-8 sm:p-10 backdrop-blur-sm">
            <div className="space-y-8">
              {sliders.map(input => (
                <div key={input.key}>
                  <div className="flex justify-between text-sm font-semibold mb-3">
                    <span className="text-slate-300">{input.label}:</span>
                    <span className="text-white/80 font-bold">
                      {input.prefix || ''}{values[input.key].toLocaleString()}{input.unit !== 'USD' ? ` ${input.unit}` : ''}
                    </span>
                  </div>
                  <input type="range" min={input.min} max={input.max} step={input.step}
                    value={values[input.key]}
                    onChange={(e) => setters[input.key](Number(e.target.value))}
                    className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white hover:accent-white/80 transition-all" />
                  <div className="flex justify-between text-[10px] text-slate-600 mt-2">
                    <span>{input.prefix || ''}{input.min}{input.unit !== 'USD' ? ` ${input.unit}` : ''}</span>
                    <span>{input.prefix || ''}{input.max.toLocaleString()}{input.unit !== 'USD' ? ` ${input.unit}` : ''}</span>
                  </div>
                </div>
              ))}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 border-t border-white/10 mt-8">
                <div className="p-5 rounded-xl bg-zinc-900/80 border border-white/5 text-center md:text-left backdrop-blur-sm hover:border-white/20 transition-all duration-300">
                  <span className="text-[10px] text-slate-500 font-bold uppercase block mb-2">Projected Mo. Views</span>
                  <span className="text-2xl font-black text-white">{calcResults.monthlyViews}</span>
                </div>
                <div className="p-5 rounded-xl bg-zinc-900/80 border border-white/5 text-center md:text-left backdrop-blur-sm hover:border-white/20 transition-all duration-300">
                  <span className="text-[10px] text-slate-500 font-bold uppercase block mb-2">Est. Conversions</span>
                  <span className="text-2xl font-black text-white/80">{calcResults.conversions}</span>
                </div>
                <div className="p-5 rounded-xl bg-white/5 border border-white/10 text-center md:text-left backdrop-blur-sm hover:border-white/30 transition-all duration-300">
                  <span className="text-[10px] text-white/70 font-bold uppercase block mb-2">Mo. Revenue Growth</span>
                  <span className="text-2xl font-black text-white">${calcResults.revenue}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
