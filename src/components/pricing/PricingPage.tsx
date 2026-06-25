import { useState } from 'react';
import { motion } from 'framer-motion';
import { Radar, Check, ChevronDown, ChevronUp, CalendarCheck } from 'lucide-react';
import { PRICING_PLANS, FAQ_ITEMS } from '../../constants/pricing';
import { CALENDLY_URL } from '../../constants/navigation';
import GlowingCard from '../ui/GlowingCard';
import Badge from '../ui/Badge';



export default function PricingPage() {
  const [pricingCycle, setPricingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section className="py-16 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-20 reveal"
      >
        <Badge icon={<Radar className="w-3.5 h-3.5" />} color="white">Investment</Badge>
        <h1 className="text-4xl sm:text-6xl font-black text-white mb-6">Premium Growth Plans</h1>
        <p className="text-slate-400 max-w-xl mx-auto mb-10 text-lg">
          No complex contracts, no secret hourly fees.{' '}
          Pay flat predictable monthly pricing. Upgrade or cancel anytime.
        </p>

        <div className="inline-flex items-center gap-1.5 bg-zinc-900/60 p-2 rounded-full border border-white/10 backdrop-blur-sm">
          <button onClick={() => setPricingCycle('monthly')}
            className={`px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 ${pricingCycle === 'monthly' ? 'bg-white text-black shadow-lg' : 'text-slate-400 hover:text-white'}`}>
            Monthly Payment
          </button>
          <button onClick={() => setPricingCycle('yearly')}
            className={`px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 ${pricingCycle === 'yearly' ? 'bg-white text-black shadow-lg' : 'text-slate-400 hover:text-white'}`}>
            Billed Yearly (Save 20%)
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
        {PRICING_PLANS.map((plan, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <GlowingCard>
              <div className={`relative p-8 rounded-[32px] bg-zinc-900/40 border transition-all duration-300 h-full flex flex-col ${
                plan.popular ? 'border-white shadow-[0_0_30px_rgba(255,255,255,0.1)] bg-gradient-to-b from-zinc-900/60 to-zinc-950/25' : 'border-white/10 hover:border-white/30'
              }`}>
                {plan.popular && (
                  <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-white text-black text-[10px] font-black uppercase tracking-widest px-6 py-2 rounded-full shadow-xl">
                    Highly Recommended
                  </span>
                )}
                <div className="mb-8">
                  <span className="text-xs text-white/60 font-bold uppercase tracking-widest">{plan.badge}</span>
                  <h3 className="text-2xl font-bold text-white mt-3">{plan.name}</h3>
                  <p className="text-slate-400 text-sm mt-3 leading-relaxed">{plan.description}</p>
                </div>
                <div className="mb-8 pt-8 border-t border-white/5">
                  <span className="text-5xl font-black text-white">${pricingCycle === 'monthly' ? plan.priceMonthly.toLocaleString() : plan.priceYearly.toLocaleString()}</span>
                  <span className="text-slate-500 text-sm">/ month</span>
                </div>
                <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer"
                  className={`w-full py-4 rounded-xl font-bold text-sm uppercase tracking-wider transition-all duration-300 mb-8 text-center flex items-center justify-center gap-2 ${
                    plan.popular ? 'bg-white text-black hover:bg-zinc-200 transform hover:scale-105' : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
                  }`}>
                  <CalendarCheck className="w-4 h-4" /> Lock In This Plan
                </a>
                <ul className="space-y-4 flex-grow">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex gap-3 items-start text-sm text-slate-300">
                      <Check className="w-5 h-5 text-white/40 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </GlowingCard>
          </motion.div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto bg-zinc-900/30 border border-white/10 rounded-3xl p-8 sm:p-12">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white text-center mb-12">Pricing Frequently Asked Questions</h3>
        <div className="space-y-4">
          {FAQ_ITEMS.map((faq, idx) => (
            <div key={idx} className="border border-white/10 rounded-xl overflow-hidden">
              <button onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors">
                <h4 className="font-bold text-white text-base pr-4">{faq.question}</h4>
                {openFaq === idx ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />}
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-6">
                  <p className="text-sm text-slate-400 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
