import { motion } from 'framer-motion';
import { Mail, MapPin, CalendarCheck } from 'lucide-react';
import { CALENDLY_URL } from '../../constants/navigation';



export default function ContactPage() {
  return (
    <section className="py-16 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch reveal"
      >
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider px-4 py-2 bg-white/5 text-white/70 border border-white/10 rounded-full backdrop-blur-sm">
              Initiate Onboarding
            </span>
            <h1 className="text-4xl sm:text-6xl font-black text-white mt-6 mb-8">
              Let's Build <br />
              <span className="text-white/80">Something Viral.</span>
            </h1>
            <p className="text-slate-400 leading-relaxed text-lg mb-12">
              Ready to scale your organic channels?{' '}
              Book a call and our creative team will formulate a customized visual blueprint.
            </p>
          </div>
          <div className="space-y-6">
            <div className="flex gap-4 items-center p-4 rounded-xl bg-zinc-900/40 border border-white/10 hover:border-white/30 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center">
                <Mail className="w-6 h-6 text-white/60" />
              </div>
              <div>
                <div className="text-xs text-slate-500 font-bold uppercase">Send us an email</div>
                <div className="text-base font-semibold text-white">hello@Athena.com</div>
              </div>
            </div>
            <div className="flex gap-4 items-center p-4 rounded-xl bg-zinc-900/40 border border-white/10 hover:border-white/30 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-white/50" />
              </div>
              <div>
                <div className="text-xs text-slate-500 font-bold uppercase">Agency Headquarters</div>
                <div className="text-base font-semibold text-white">Austin, TX | Los Angeles, CA</div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-zinc-900/40 border border-white/10 rounded-[32px] p-8 sm:p-12 relative overflow-hidden flex flex-col items-center justify-center text-center">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-2xl" />
          <div className="w-20 h-20 rounded-full bg-white/5 border border-white/20 flex items-center justify-center mx-auto mb-8">
            <CalendarCheck className="w-10 h-10 text-white/70" />
          </div>
          <h3 className="text-3xl font-black text-white mb-4">Book a Strategy Session</h3>
          <p className="text-slate-400 text-base max-w-md mx-auto mb-10 leading-relaxed">Skip the form. Book a 15-minute discovery call directly — we'll discuss your vision, goals, and how we can help.</p>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-white text-black hover:bg-zinc-200 font-bold text-sm uppercase tracking-wider transition-all duration-300 transform hover:scale-105 active:scale-95">
            <CalendarCheck className="w-5 h-5" /> Schedule Your Call Now
          </a>
          <p className="text-xs text-slate-500 mt-6">No commitment. No spam. Just a conversation.</p>
        </div>
      </motion.div>
    </section>
  );
}
