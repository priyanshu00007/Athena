import { useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Video } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useShowreel } from '../../hooks/useShowreel';



export default function ShowreelSection() {
  const { isPlaying, setIsPlaying, isMuted, setIsMuted, videoProgress, fakeViews } = useShowreel();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 90%', 'start 40%'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const fadeY = useTransform(scrollYProgress, [0, 1], [40, 0]);
  const fadeOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={sectionRef} className="py-20 px-6 max-w-7xl mx-auto">
      <motion.div
        style={{ scale, y: fadeY, opacity: fadeOpacity }}
        className="bg-zinc-900/60 border border-white/10 rounded-[40px] overflow-hidden p-8 sm:p-12 relative group/showreel"
      >
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:via-white/50 transition-all duration-500" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="inline-flex items-center gap-1.5 bg-white/5 text-white/70 border border-white/10 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest mb-6 backdrop-blur-sm">
                <Video className="w-3.5 h-3.5" /> High-Ticket Production
              </div>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-6">
                Behold Our <br />
                <span className="text-white/80">2026 Showreel.</span>
              </h2>
              <p className="text-slate-400 leading-relaxed mb-8 text-lg">
                Press play to unlock a 60-second dopamine overdrive showcasing our highest production clips
                , custom edits, viral color presets, and master motion designs.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-8 border-t border-white/10">
                <div className="space-y-1">
                  <div className="text-3xl font-extrabold text-white">100%</div>
                  <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Algorithmic Match</div>
                </div>
                <div className="space-y-1">
                  <div className="text-3xl font-extrabold text-white/80">4K UHD</div>
                  <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Pristine Delivery</div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative aspect-video rounded-2xl bg-zinc-950 border border-white/10 overflow-hidden shadow-2xl group/player hover:border-white/30 transition-all duration-500"
            >
              <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                {isPlaying ? (
                  <div className="w-full h-full relative flex items-center justify-center bg-zinc-950">
                    <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.2)_0%,transparent_70%)] animate-pulse" />
                    <div className="absolute top-4 left-4 font-mono text-[9px] text-white/60 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/10">PRORES_422_HQ.mov</div>
                    <div className="absolute bottom-4 right-4 font-mono text-[9px] text-white/60 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/10">FPS: 60.00 | COLOR: REC.709</div>
                    <div className="flex gap-1.5 items-end h-20 pointer-events-none">
                      {[...Array(20)].map((_, i) => (
                        <div key={i} className="w-1 bg-white/40 rounded-full animate-soundWave"
                          style={{ height: `${Math.floor(Math.random() * 60) + 10}px`, animationDelay: `${i * 0.05}s` }} />
                      ))}
                    </div>
                  </div>
                ) : (
                  <>
                    <img src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop" alt="Showreel Preview"
                      className="w-full h-full object-cover opacity-60 group-hover/player:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  </>
                )}
              </div>

              <div className="absolute inset-0 flex flex-col justify-between p-6 z-10">
                <div className="flex justify-between items-center">
                  <span className="px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-xs font-semibold text-white border border-white/10 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-white animate-ping" /> Live Broadcast
                  </span>
                  <span className="text-xs font-mono bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/5 text-slate-300">
                    Telemetry: {fakeViews.toLocaleString()} views
                  </span>
                </div>

                <div className="self-center">
                  <button onClick={() => setIsPlaying(!isPlaying)}
                    className="w-20 h-20 rounded-full bg-white/10 text-white flex items-center justify-center shadow-2xl border border-white/20 transform group-hover/player:scale-110 active:scale-95 transition-all duration-300 hover:bg-white/20">
                    {isPlaying ? <Pause className="w-8 h-8 text-white" /> : <Play className="w-8 h-8 text-white translate-x-1" />}
                  </button>
                </div>

                <div className="bg-black/60 backdrop-blur-xl p-4 rounded-xl border border-white/10 flex items-center gap-4">
                  <button onClick={() => setIsMuted(!isMuted)} className="text-white hover:text-white/70 transition-colors">
                    {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                  </button>
                  <div className="flex-1 h-1.5 bg-white/10 rounded-full relative overflow-hidden cursor-pointer">
                    <div className="absolute top-0 left-0 bottom-0 bg-white/50 transition-all duration-100 rounded-full"
                      style={{ width: `${videoProgress}%` }} />
                  </div>
                  <span className="text-xs font-mono text-slate-300 whitespace-nowrap">
                    0:{Math.floor((videoProgress / 100) * 60).toString().padStart(2, '0')} / 1:00
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
