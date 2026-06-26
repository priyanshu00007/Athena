import { useState, type FormEvent } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';

export default function ContactForm() {
  const [result, setResult] = useState('');

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setResult('sending');
    const form = event.currentTarget;
    const data = new FormData(form);
    const key = 'f5cb76c6-010c-42f2-9011-3b468f5998a6';
    const url = 'https://api.web3forms.com/submit';
    data.append('access_key', key);
    data.append('from_name', 'Athena Contact');
    data.append('_captcha', 'false');

    try {
      const res = await fetch(url, { method: 'POST', body: data });
      const json = await res.json();
      if (json.success) { setResult('success'); form.reset(); }
      else { setResult('error'); }
    } catch { setResult('error'); }
  };

  return (
    <form onSubmit={onSubmit} className="w-full space-y-3">
      <input type="text" name="name" required placeholder="Your name"
        className="w-full bg-zinc-950 border border-white/10 rounded-xl px-5 py-3.5 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-white/30 transition-colors" />
      <input type="email" name="email" required placeholder="you@example.com"
        className="w-full bg-zinc-950 border border-white/10 rounded-xl px-5 py-3.5 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-white/30 transition-colors" />
      <textarea name="message" required rows={4} placeholder="Tell us about your project..."
        className="w-full bg-zinc-950 border border-white/10 rounded-xl px-5 py-3.5 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-white/30 transition-colors resize-none" />
      <button type="submit" disabled={result === 'sending'}
        className="w-full py-3.5 rounded-xl bg-white text-black font-bold text-sm hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2 disabled:opacity-50">
        {result === 'sending' ? 'Sending...' : <><Send className="w-4 h-4" /> Send Message</>}
      </button>
      {result === 'success' && (
        <div className="flex items-center gap-2 text-green-400 text-xs bg-green-400/10 border border-green-400/20 rounded-xl px-4 py-3">
          <CheckCircle className="w-4 h-4 shrink-0" /> Sent! We'll be in touch.
        </div>
      )}
      {result === 'error' && (
        <div className="flex items-center gap-2 text-red-400 text-xs bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3">
          <AlertCircle className="w-4 h-4 shrink-0" /> Something went wrong. Try again.
        </div>
      )}
    </form>
  );
}
