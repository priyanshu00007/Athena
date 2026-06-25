import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, CalendarCheck } from 'lucide-react';
import { NAV_TABS, MOBILE_NAV_ITEMS, CALENDLY_URL } from '../../constants/navigation';

interface NavbarProps {
  activeTab: string;
  navigateTo: (tab: string) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  scrolled: boolean;
}

export default function Navbar({
  activeTab,
  navigateTo,
  mobileMenuOpen,
  setMobileMenuOpen,
  scrolled,
}: NavbarProps) {
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0A0A0F]/80 backdrop-blur-xl py-4 border-b border-white/5 shadow-lg'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="cursor-pointer group" onClick={() => navigateTo('home')}>
          <span className="text-xl font-black tracking-tight">
            <span className="text-white/90 group-hover:text-white transition-colors duration-300">Athena</span>
          </span>
        </div>

        <nav className="hidden lg:flex items-center gap-1 bg-white/[0.03] border border-white/10 rounded-full p-1.5 backdrop-blur-md">
          {NAV_TABS.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => navigateTo(tab.id)}
                className={`relative px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors duration-300 flex items-center gap-2 ${
                  activeTab === tab.id ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/10 border border-white/20 shadow-lg"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="relative px-6 py-2.5 rounded-full text-sm font-semibold overflow-hidden group border border-white/10 hover:border-white/30 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10 flex items-center gap-2 text-white group-hover:scale-105 transition-transform duration-200">
              Schedule a Call
              <CalendarCheck className="w-4 h-4 text-white/60 group-hover:text-white transition-colors" />
            </span>
          </a>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-[#0A0A0F]/95 backdrop-blur-xl border-b border-white/10 py-6 px-6 shadow-2xl"
          >
            <div className="flex flex-col gap-4">
              {MOBILE_NAV_ITEMS.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => navigateTo(tab.id)}
                  className={`w-full text-left py-3 px-4 rounded-xl text-lg font-medium transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-white/10 border-l-4 border-white/60 text-white'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
              <hr className="border-white/10 my-2" />
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-white/10 text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                <CalendarCheck className="w-5 h-5" /> Schedule a Meeting
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
