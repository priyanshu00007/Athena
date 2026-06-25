import { Layers, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../../constants/services';
import GlowingCard from '../ui/GlowingCard';
import Badge from '../ui/Badge';
import SectionHeading from '../ui/SectionHeading';
import ScrollFade from '../ui/ScrollFade';

export default function ServicesSection() {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto relative">
      <div className="group/heading cursor-pointer">
        <SectionHeading
          badge={<Badge icon={<Layers className="w-3.5 h-3.5" />} color="white">What We Do Best</Badge>}
          title="Surgical Visual Interventions."
          subtitle="We design state-of-the-art social media pathways, custom animated workflows, and paid UGC ads calibrated to achieve massive conversions."
        />
        <div className="h-0.5 bg-white/0 group-hover/heading:bg-white/20 transition-all duration-500 rounded-full w-0 group-hover/heading:w-full mx-auto -mt-4 mb-4" />
      </div>

      <ScrollFade className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map(serv => (
          <GlowingCard key={serv.id} className="h-full">
            <div
              className="group relative p-8 rounded-3xl bg-zinc-900/40 border border-white/10 hover:border-white/30 transition-all duration-500 h-full flex flex-col hover:-translate-y-2"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-2xl group-hover:scale-150 transition-transform duration-500" />

              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{serv.icon}</span>
                  <span className="text-xs font-bold uppercase px-3 py-1.5 bg-white/5 border border-white/10 text-slate-400 rounded-full">{serv.tag}</span>
                </div>
                <span className="text-xs font-black px-3 py-1.5 rounded-full bg-white/10 text-white shadow-lg border border-white/10">
                  {serv.metrics}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-white/90 transition-all duration-300">
                {serv.title}
              </h3>

              <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-grow">{serv.description}</p>

              <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-auto">
                <span className="text-xs text-slate-500 font-bold group-hover:text-slate-300 transition-colors">EXPLORE WORK</span>
                <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
              </div>
            </div>
          </GlowingCard>
        ))}
      </ScrollFade>
    </section>
  );
}
