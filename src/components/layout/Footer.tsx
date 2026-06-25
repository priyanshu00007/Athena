import { useState } from 'react';
import { Sparkles, Send, ArrowUp } from 'lucide-react';
import { FOOTER_NAV_ITEMS } from '../../constants/navigation';

interface FooterProps {
  navigateTo: (tab: string) => void;
}

export default function Footer({ navigateTo }: FooterProps) {
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-zinc-950 border-t border-white/5 relative z-10">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-2.5 cursor-pointer group" onClick={() => navigateTo('home')}>
              <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-white/20 transition-all duration-300">
                <Sparkles className="w-5 h-5 text-white/80" />
              </div>
              <span className="text-xl font-black text-white tracking-tight">
                visual<span className="text-white/50">joy</span>
              </span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
              Elite organic digital interventions, custom animated video editing, and paid social UGC systems for creators and agencies.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs text-slate-400 font-semibold uppercase tracking-[0.12em] mb-6">Navigate</h4>
            <ul className="space-y-3">
              {FOOTER_NAV_ITEMS.map(tab => (
                <li key={tab}>
                  <button onClick={() => navigateTo(tab)}
                    className="text-sm text-slate-500 hover:text-white transition-colors duration-200 capitalize">
                    {tab === 'portfolio' ? 'Showcase' : tab === 'ai-tools' ? 'Creator AI' : tab}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs text-slate-400 font-semibold uppercase tracking-[0.12em] mb-6">Legal</h4>
            <ul className="space-y-3">
              {['Privacy Policy', 'Terms of Service', 'Refund Guarantee', 'Affiliate Portal'].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm text-slate-500 hover:text-white transition-colors duration-200">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="text-xs text-slate-400 font-semibold uppercase tracking-[0.12em] mb-6">Stay Ahead</h4>
            <p className="text-sm text-slate-500 leading-relaxed mb-4">
              Get 3 high-converting script hooks delivered every Thursday.
            </p>
            {newsletterSubmitted ? (
              <div className="flex items-center gap-2 text-sm text-white/80 bg-white/5 border border-white/10 rounded-lg px-4 py-3">
                <Send className="w-4 h-4 text-white/50" />
                <span className="font-medium">You're in. Check your inbox Thursday!</span>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setNewsletterSubmitted(true); }} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  className="flex-1 bg-zinc-900 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-white/30 text-white placeholder:text-slate-600 transition-colors duration-200"
                />
                <button type="submit"
                  className="px-5 py-3 bg-white text-black rounded-lg text-sm font-semibold hover:bg-white/90 transition-all duration-200 whitespace-nowrap">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-slate-600 font-medium tracking-wide">
            &copy; 2026 Athena Agency. All rights reserved.
          </span>
          <div className="flex items-center gap-6">
            <span className="text-xs text-slate-600">
              Crafted for conversion
            </span>
            <button onClick={scrollToTop}
              className="p-2 rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 hover:border-white/30 transition-all duration-200">
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
