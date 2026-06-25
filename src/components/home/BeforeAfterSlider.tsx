import { useRef } from 'react';
import { Sliders, CheckCircle2 } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useBeforeAfter } from '../../hooks/useBeforeAfter';
export default function BeforeAfterSlider() {
  const { beforeAfterOffset, beforeAfterRef, handleTouchMove, handleMouseDown } = useBeforeAfter();
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'start 40%'],
  });
  const fadeY = useTransform(scrollYProgress, [0, 1], [30, 0]);
  const fadeOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.div ref={sectionRef} style={{ y: fadeY, opacity: fadeOpacity }} className="mt-32 bg-zinc-900/40 border border-white/10 rounded-[40px] p-8 sm:p-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <span className="text-xs font-bold uppercase tracking-wider px-4 py-2 bg-white/5 text-white/70 border border-white/10 rounded-full backdrop-blur-sm">
            Interactive Visual Enhancement
          </span>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white mt-6 mb-6">Drag to Reveal Raw to Viral Contrast.</h3>
          <p className="text-slate-400 leading-relaxed mb-8 text-lg">
            See how our proprietary editing process transforms bland raw footage into high-engagement assets.
          </p>
          <ul className="space-y-4">
            {[
              "Raw Log to vibrant cinematic Rec.709 color grade",
              "Addition of responsive tracking subtitles",
              "Cinematic frame reframing and custom sound triggers",
              "Retention curves optimized by up to 2.4x"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-slate-300 hover:text-white transition-colors">
                <CheckCircle2 className="w-5 h-5 text-white/40 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <div ref={beforeAfterRef}
            onMouseDown={handleMouseDown}
            onTouchMove={handleTouchMove}
            className="relative w-full aspect-video rounded-2xl bg-black border border-white/10 overflow-hidden select-none cursor-ew-resize group"
          >
            <div className="absolute inset-0">
              <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop" alt="Before Grading"
                className="w-full h-full object-cover filter grayscale sepia brightness-75" draggable="false" />
              <div className="absolute right-4 bottom-4 bg-black/80 backdrop-blur-sm px-4 py-2 rounded-lg text-xs font-bold text-slate-400 border border-white/10">RAW LOG CAMERA</div>
            </div>

            <div className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${beforeAfterOffset}%` }}>
              <div className="absolute top-0 left-0 h-full w-full">
                <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop" alt="After Grading"
                  className="w-full h-full object-cover filter saturate-150 contrast-125" draggable="false" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-16 left-4 flex gap-0.5 items-end h-10">
                  {[...Array(8)].map((_, idx) => (
                    <div key={idx} className="w-1 bg-white/40 rounded-full animate-soundWave" style={{ height: `${20 + idx * 8}px`, animationDelay: `${idx * 0.1}s` }} />
                  ))}
                </div>
                <div className="absolute left-4 bottom-4 bg-white/10 text-white px-4 py-2 rounded-lg text-xs font-bold border border-white/20">Athena VIRAL GRADE</div>
              </div>
            </div>

            <div className="absolute inset-y-0 w-1 bg-white/40 cursor-ew-resize group-hover:w-1.5 transition-all duration-300"
              style={{ left: `${beforeAfterOffset}%` }}>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-black flex items-center justify-center shadow-2xl border-2 border-white group-hover:scale-110 transition-transform duration-300">
                <Sliders className="w-5 h-5" />
              </div>
            </div>
          </div>
          <p className="text-center text-xs text-slate-500 mt-4 font-semibold">&larr; Drag the center slider left/right to compare &rarr;</p>
        </div>
      </div>
    </motion.div>
  );
}
