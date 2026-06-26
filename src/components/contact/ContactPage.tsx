import { Mail, MapPin } from 'lucide-react';
import ContactForm from './ContactForm';

export default function ContactPage() {
  return (
    <section className="py-16 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest px-4 py-2 bg-white/5 text-white/70 border border-white/10 rounded-full">
              Initiate Onboarding
            </span>
            <h1 className="text-4xl sm:text-6xl font-black text-white mt-6 mb-6">
              Let's Build <br /> Something Viral.
            </h1>
            <p className="text-slate-400 leading-relaxed text-lg">
              Fill out the form and our team will craft a customized visual blueprint for your brand.
            </p>
          </div>

          <div className="mt-10 space-y-4">
            {[
              { icon: Mail, label: 'Send us an email', value: 'hello@Athena.com' },
              { icon: MapPin, label: 'Agency Headquarters', value: 'Austin, TX & Los Angeles, CA' },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 items-center p-4 rounded-xl bg-zinc-900/40 border border-white/10">
                <div className="w-11 h-11 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-white/50" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 font-bold uppercase">{item.label}</div>
                  <div className="text-sm font-semibold text-white">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 bg-zinc-900/40 border border-white/10 rounded-[32px] p-8 sm:p-10">
          <h3 className="text-2xl font-black text-white mb-1">Send us a Message</h3>
          <p className="text-slate-400 text-sm mb-8">We'll get back within 24 hours.</p>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
