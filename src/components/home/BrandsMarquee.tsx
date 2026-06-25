import { Zap } from 'lucide-react';
import { BRANDS } from '../../constants/brands';
import { ScrollVelocityContainer, ScrollVelocityRow } from '../ui/scroll-based-velocity';

export default function BrandsMarquee() {
  return (
    <section className="relative z-20 -mt-48 pt-64 pb-16 border-b border-white/5 overflow-hidden">
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#0A0A0F] to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#0A0A0F] to-transparent z-10" />
      <ScrollVelocityContainer>
        <ScrollVelocityRow baseVelocity={3} direction={-1} scrollReactivity>
          {BRANDS.map((brand, idx) => (
            <span key={idx} className="inline-flex items-center gap-3 mx-8 text-lg font-bold text-slate-600 tracking-wider cursor-default">
              <Zap className="w-4 h-4 text-white/20 fill-white/20" />
              <span>{brand}</span>
            </span>
          ))}
        </ScrollVelocityRow>
      </ScrollVelocityContainer>
    </section>
  );
}
