import React, { useState } from 'react';
import {
  PaintRoller, Hammer, Wrench, Phone, MessageCircle, Mail, MapPin,
  ChevronRight, ShieldCheck, Clock, Star, X, Calculator, Ruler,
  ChevronUp, Zap, CheckCircle2, ArrowRight, BadgeCheck, Users, Briefcase, LayoutDashboard
} from 'lucide-react';
import { Link } from 'wouter';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

type ServiceKey = 'painting' | 'floor' | 'renovation' | 'repair';

interface ServiceConfig {
  name: string; nameZh: string; icon: React.ReactNode;
  pricePerSqFt: { low: number; high: number }; tip: string;
  accentFrom: string; accentTo: string; badge: string;
}

const SERVICES: Record<ServiceKey, ServiceConfig> = {
  painting:    { name: 'Interior Painting',    nameZh: '油漆工程', icon: <PaintRoller className="w-6 h-6" />, pricePerSqFt: { low: 28.75, high: 32.5 },  tip: 'Includes primer, 2 finish coats, masking & drop sheets.', accentFrom: 'from-orange-500', accentTo: 'to-amber-400', badge: 'HK$2,300–2,600 / 80 sq ft' },
  floor:       { name: 'Floor Polishing',      nameZh: '地板拋光', icon: <span className="font-bold text-xl leading-none">木</span>, pricePerSqFt: { low: 18, high: 32 }, tip: 'Dust-free sanding, 2 coats sealant, buffing.', accentFrom: 'from-amber-500', accentTo: 'to-yellow-400', badge: 'HK$18–32 / sq ft' },
  renovation:  { name: 'Renovation',           nameZh: '裝修工程', icon: <Hammer className="w-6 h-6" />,      pricePerSqFt: { low: 80, high: 180 }, tip: 'Full reno including materials, labour & management.', accentFrom: 'from-blue-600',   accentTo: 'to-sky-400',   badge: 'HK$80–180 / sq ft' },
  repair:      { name: 'Repair & Maintenance', nameZh: '維修保養', icon: <Wrench className="w-6 h-6" />,      pricePerSqFt: { low: 8,  high: 15  }, tip: 'Estimate only — many repairs are priced by job.',  accentFrom: 'from-slate-600',  accentTo: 'to-slate-400',  badge: 'HK$8–15 / sq ft' },
};

const formatHKD = (val: number) =>
  new Intl.NumberFormat('en-HK', { style: 'currency', currency: 'HKD', minimumFractionDigits: 0 }).format(val);

/* ── Quote Modal ────────────────────────────────────────── */
function QuoteModal({ service, onClose }: { service: ServiceKey; onClose: () => void }) {
  const cfg = SERVICES[service];
  const [sqft, setSqft] = useState('');
  const [name, setName] = useState('');
  const [notes, setNotes] = useState('');
  const [step, setStep] = useState<'form' | 'result'>('form');

  const numSqft = parseFloat(sqft);
  const isValid = !isNaN(numSqft) && numSqft > 0;
  const low  = isValid ? Math.round(numSqft * cfg.pricePerSqFt.low)  : 0;
  const high = isValid ? Math.round(numSqft * cfg.pricePerSqFt.high) : 0;

  function handleEstimate(e: React.FormEvent) { e.preventDefault(); if (isValid) setStep('result'); }

  function buildWhatsApp() {
    const lines = [
      `Hi B&C Handyman, I'd like a quote for:`, ``,
      `🔧 Service: ${cfg.name} (${cfg.nameZh})`,
      `📐 Area: ${numSqft} sq ft`,
      `💰 Estimated range: ${formatHKD(low)} – ${formatHKD(high)}`,
      name  ? `👤 Name: ${name}`   : '',
      notes ? `📝 Notes: ${notes}` : '',
      ``, `Please confirm availability and final pricing. Thank you!`,
    ].filter(Boolean).join('\n');
    return `https://wa.me/85297731440?text=${encodeURIComponent(lines)}`;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} />
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden">
        {/* Modal Header */}
        <div className={`bg-gradient-to-r ${cfg.accentFrom} ${cfg.accentTo} px-6 py-5`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-white">{cfg.icon}</div>
              <div>
                <div className="font-bold text-white text-base" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{cfg.name}</div>
                <div className="text-white/70 text-xs">{cfg.nameZh} · Instant Estimate</div>
              </div>
            </div>
            <button onClick={onClose} className="text-white/70 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/10">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {step === 'form' ? (
          <form onSubmit={handleEstimate} className="p-6 space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Area Size</label>
              <div className="relative">
                <Ruler className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input type="number" min="1" step="1" placeholder="e.g. 500"
                  value={sqft} onChange={e => setSqft(e.target.value)} autoFocus
                  className="w-full pl-11 pr-16 py-3.5 rounded-2xl border-2 border-slate-100 focus:border-orange-400 focus:outline-none text-slate-900 font-semibold text-xl transition-colors bg-slate-50 focus:bg-white"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium">sq ft</span>
              </div>
              {isValid && (
                <div className="mt-3 bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-2xl px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-orange-600 font-semibold text-sm"><Zap className="w-4 h-4" /> Instant estimate</div>
                  <div className="text-orange-700 font-extrabold text-lg">{formatHKD(low)} – {formatHKD(high)}</div>
                </div>
              )}
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">{cfg.tip}</p>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Your Name <span className="font-normal normal-case">(optional)</span></label>
              <input type="text" placeholder="e.g. Mr Chan" value={name} onChange={e => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-100 focus:border-orange-400 focus:outline-none text-slate-900 transition-colors bg-slate-50 focus:bg-white text-sm" />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Notes <span className="font-normal normal-case">(optional)</span></label>
              <textarea rows={2} placeholder="e.g. 3-bedroom flat in Wan Chai, walls only" value={notes} onChange={e => setNotes(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-100 focus:border-orange-400 focus:outline-none text-slate-900 transition-colors bg-slate-50 focus:bg-white text-sm resize-none" />
            </div>
            <button type="submit" disabled={!isValid}
              className="w-full py-4 rounded-2xl font-bold text-sm bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 disabled:opacity-30 disabled:cursor-not-allowed text-white transition-all flex items-center justify-center gap-2 shadow-lg shadow-orange-200">
              <Calculator className="w-4 h-4" /> Calculate My Estimate
            </button>
          </form>
        ) : (
          <div className="p-6 space-y-4">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-white text-center">
              <div className="text-xs text-slate-400 uppercase tracking-widest mb-2">Estimated Price Range</div>
              <div className="text-3xl font-extrabold mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{low === high ? formatHKD(low) : `${formatHKD(low)} – ${formatHKD(high)}`}</div>
              <div className="text-slate-400 text-sm">for {numSqft} sq ft · {cfg.name}</div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              {(cfg.pricePerSqFt.low === cfg.pricePerSqFt.high
                ? [['Area', `${numSqft} sq ft`], ['Rate', `HK$${cfg.pricePerSqFt.low}/sqft`], ['Total', formatHKD(low)]]
                : [['Area', `${numSqft} sq ft`], ['Low rate', `HK$${cfg.pricePerSqFt.low}/sqft`], ['High rate', `HK$${cfg.pricePerSqFt.high}/sqft`]]
              ).map(([l, v]) => (
                <div key={l} className="bg-slate-50 rounded-2xl p-3">
                  <div className="text-xs text-slate-400 mb-1">{l}</div>
                  <div className="font-bold text-slate-900 text-xs">{v}</div>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400 text-center leading-relaxed">Final price depends on site conditions, materials and access. Contact us for a free on-site quote.</p>
            <div className="space-y-2.5">
              <a href={buildWhatsApp()} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full bg-[#25D366] hover:bg-[#1eb85a] text-white font-bold py-4 px-6 rounded-2xl transition-colors shadow-lg shadow-green-100">
                <MessageCircle className="w-5 h-5" /> Send via WhatsApp
              </a>
              <a href="tel:+85297731440"
                className="flex items-center justify-center gap-3 w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold py-3 px-6 rounded-2xl transition-colors text-sm">
                <Phone className="w-4 h-4" /> Call +852 9773 1440
              </a>
            </div>
            <button onClick={() => setStep('form')} className="w-full text-slate-400 hover:text-slate-600 text-xs flex items-center justify-center gap-1 transition-colors">
              <ChevronUp className="w-3 h-3" /> Edit estimate
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Main Website ────────────────────────────────────────── */
export default function Website() {
  const [quoteService, setQuoteService] = useState<ServiceKey | null>(null);

  const testimonials = [
    { name: 'Mrs. Wong', location: 'Mid-Levels', rating: 5, service: 'Renovation', text: 'B&C transformed our flat in just 3 weeks. Clean, professional and exactly on budget. Will definitely use again.' },
    { name: 'Mr. Cheung', location: 'Taikoo Shing', rating: 5, service: 'Floor Polishing', text: 'Our 20-year-old parquet looks brand new. The team was punctual, tidy and very skilled. Highly recommended!' },
    { name: 'Ms. Lam', location: 'Wan Chai',    rating: 5, service: 'Painting',      text: 'Excellent work from start to finish. They moved all our furniture and left the flat spotless. Great price too.' },
  ];

  const steps = [
    { n: '01', title: 'Get an Instant Estimate', desc: 'Enter your square footage on any service card and receive an immediate price range — no waiting.' },
    { n: '02', title: 'Send via WhatsApp',        desc: 'Your estimate and details are pre-filled. One tap sends everything to us. We reply within 2 hours.' },
    { n: '03', title: 'We Come to You',           desc: 'Our team arrives on time, does a free on-site assessment and confirms the final price before starting.' },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900" style={{ fontFamily: "'Inter', sans-serif" }}>

      {quoteService && <QuoteModal service={quoteService} onClose={() => setQuoteService(null)} />}

      {/* ── NAV ── */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-17 py-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center text-white font-extrabold text-sm shadow-md shadow-orange-200">
              B&C
            </div>
            <div>
              <div className="font-extrabold text-slate-900 text-base leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>B&C Handyman</div>
              <div className="text-[10px] text-slate-400 tracking-[0.2em] font-medium">裝修維修</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-500">
            {[['#services','Services'],['#how','How it Works'],['#reviews','Reviews'],['#contact','Contact']].map(([href, label]) => (
              <a key={href} href={href} className="hover:text-orange-600 transition-colors">{label}</a>
            ))}
          </nav>
          <a href="https://wa.me/85297731440"
            className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-all shadow-sm shadow-orange-200 hover:shadow-orange-300">
            <MessageCircle className="w-4 h-4" /> WhatsApp Us
          </a>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="relative overflow-hidden" style={{ minHeight: 580 }}>
        <img src={`${BASE}/images/bnc-hero.png`} alt="B&C Handyman at work" className="absolute inset-0 w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-slate-900/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
        <div className="relative max-w-6xl mx-auto px-6 py-28 flex flex-col justify-center" style={{ minHeight: 580 }}>
          <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/30 text-orange-300 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 w-fit backdrop-blur-sm">
            <BadgeCheck className="w-3.5 h-3.5" /> Hong Kong's Trusted Contractor Since 2009
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight mb-6 max-w-2xl" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Quality repairs &amp;<br />renovation, <span className="text-orange-400">done right.</span>
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed mb-10 max-w-xl">
            Painting, floor polishing, renovation and repairs — handled by licensed, experienced professionals across Hong Kong.
          </p>
          <div className="flex flex-wrap gap-3 mb-8">
            <a href="#services"
              className="flex items-center gap-2 bg-orange-600 hover:bg-orange-500 text-white font-bold px-7 py-3.5 rounded-xl transition-all text-sm shadow-lg shadow-orange-900/40">
              Get a Free Estimate <ArrowRight className="w-4 h-4" />
            </a>
            <a href="https://wa.me/85297731440"
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold px-7 py-3.5 rounded-xl transition-all text-sm backdrop-blur-sm">
              <Phone className="w-4 h-4" /> +852 9773 1440
            </a>
          </div>
          <div className="flex items-center gap-3 w-fit bg-emerald-500/15 border border-emerald-400/30 backdrop-blur-sm px-5 py-3 rounded-2xl">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400"></span>
            </span>
            <span className="text-emerald-300 font-bold text-sm tracking-wide">Available 24/7</span>
            <span className="text-emerald-400/60 text-xs">· Call or WhatsApp anytime</span>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <section className="bg-slate-900">
        <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: '1,000+', label: 'Happy Clients' },
            { value: '15+',    label: 'Years Experience' },
            { value: '4.9★',   label: 'Average Rating' },
            { value: '24/7',   label: 'Always Available' },
          ].map(s => (
            <div key={s.label}>
              <div className="text-2xl font-extrabold text-orange-400 mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{s.value}</div>
              <div className="text-slate-400 text-xs font-medium uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 text-xs font-bold px-3 py-1.5 rounded-full mb-4 uppercase tracking-wider">Our Services</div>
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Everything your home needs</h2>
            <p className="text-slate-500 max-w-md mx-auto">Specialist services for Hong Kong homes and commercial spaces. Get an instant estimate in seconds.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {(Object.entries(SERVICES) as [ServiceKey, ServiceConfig][]).map(([key, cfg]) => (
              <div key={key} className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-slate-200 hover:shadow-xl transition-all duration-300">
                <div className="h-56 overflow-hidden relative">
                  <img
                    src={`${BASE}/images/bnc-${key === 'painting' ? 'painting' : key === 'floor' ? 'floor' : key === 'renovation' ? 'reno' : 'repair'}.png`}
                    alt={cfg.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className={`absolute top-4 left-4 bg-gradient-to-r ${cfg.accentFrom} ${cfg.accentTo} text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md`}>
                    {cfg.badge}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-10 h-10 bg-gradient-to-br ${cfg.accentFrom} ${cfg.accentTo} rounded-xl flex items-center justify-center text-white shadow-sm`}>
                      {cfg.icon}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-slate-900 text-lg leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{cfg.name}</h3>
                      <div className="text-xs text-slate-400 font-medium">{cfg.nameZh}</div>
                    </div>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed mb-5">{cfg.tip}</p>
                  <button onClick={() => setQuoteService(key)}
                    className="group/btn flex items-center gap-2 text-orange-600 text-sm font-bold hover:gap-3 transition-all">
                    <Calculator className="w-4 h-4" /> Get Instant Estimate
                    <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 text-xs font-bold px-3 py-1.5 rounded-full mb-4 uppercase tracking-wider">How It Works</div>
            <h2 className="text-4xl font-extrabold text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Quote in under 60 seconds</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-10 left-[25%] right-[25%] h-px bg-gradient-to-r from-orange-200 via-orange-300 to-orange-200" />
            {steps.map((s, i) => (
              <div key={i} className="text-center relative">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-orange-200 text-white font-extrabold text-2xl" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {s.n}
                </div>
                <h3 className="font-extrabold text-slate-900 text-lg mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{s.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: <ShieldCheck className="w-6 h-6" />, title: 'Licensed & Insured', desc: 'Registered HK contractor with full public liability coverage on every single job.' },
              { icon: <Clock className="w-6 h-6" />,       title: '24/7 Availability',  desc: 'We\'re available around the clock — call or WhatsApp us any time of day or night, including weekends and holidays.' },
              { icon: <BadgeCheck className="w-6 h-6" />,  title: '15+ Years Experience', desc: 'Trusted by over 1,000 Hong Kong homeowners across HK Island, Kowloon & NT.' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center text-orange-400 shrink-0">{item.icon}</div>
                <div>
                  <h4 className="font-extrabold text-white text-base mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{item.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="reviews" className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-yellow-50 text-yellow-600 text-xs font-bold px-3 py-1.5 rounded-full mb-4 uppercase tracking-wider">Client Reviews</div>
            <h2 className="text-4xl font-extrabold text-slate-900 mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>What our clients say</h2>
            <div className="flex items-center justify-center gap-1.5">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
              <span className="text-slate-500 text-sm ml-2 font-medium">4.9 / 5 across 200+ reviews</span>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white rounded-2xl p-7 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 text-sm" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{t.name}</div>
                    <div className="text-slate-400 text-xs">{t.location} · {t.service}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-slate-900 rounded-3xl overflow-hidden">
            <div className="grid md:grid-cols-2">
              {/* Left */}
              <div className="p-10 md:p-14">
                <div className="inline-flex items-center gap-2 bg-orange-500/10 text-orange-400 text-xs font-bold px-3 py-1.5 rounded-full mb-6 uppercase tracking-wider">Get in Touch</div>
                <h2 className="text-3xl font-extrabold text-white mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Get a free quote today.</h2>
                <p className="text-slate-400 text-sm leading-relaxed mb-10">Send a WhatsApp with photos of your project and we'll reply within 2 hours with a clear, honest price.</p>
                <div className="space-y-6">
                  {[
                    { href: 'https://wa.me/85297731440', icon: <MessageCircle className="w-5 h-5" />, bg: 'bg-[#25D366]/15 text-[#25D366]', label: 'WhatsApp (Fastest)', value: '+852 9773 1440', hoverColor: 'group-hover:text-[#25D366]' },
                    { href: 'tel:+85297731440',           icon: <Phone className="w-5 h-5" />,          bg: 'bg-orange-500/15 text-orange-400', label: 'Call Us',            value: '+852 9773 1440', hoverColor: 'group-hover:text-orange-400' },
                    { href: 'mailto:Balasidhu9@gmail.com',icon: <Mail className="w-5 h-5" />,           bg: 'bg-white/10 text-slate-300',      label: 'Email',              value: 'Balasidhu9@gmail.com', hoverColor: 'group-hover:text-white' },
                  ].map(item => (
                    <a key={item.label} href={item.href} className="flex items-center gap-4 group">
                      <div className={`w-12 h-12 ${item.bg} rounded-xl flex items-center justify-center shrink-0`}>{item.icon}</div>
                      <div>
                        <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-0.5">{item.label}</div>
                        <div className={`text-white font-bold text-base transition-colors ${item.hoverColor}`}>{item.value}</div>
                      </div>
                    </a>
                  ))}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 text-slate-400 rounded-xl flex items-center justify-center shrink-0"><MapPin className="w-5 h-5" /></div>
                    <div>
                      <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-0.5">Service Area</div>
                      <div className="text-slate-300 font-semibold text-sm">HK Island · Kowloon · New Territories</div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Right — QR */}
              <div className="bg-slate-800 p-10 md:p-14 flex flex-col items-center justify-center gap-6">
                <div className="text-center">
                  <div className="text-white font-extrabold text-xl mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Scan to WhatsApp</div>
                  <p className="text-slate-400 text-sm">Point your camera to open a chat instantly</p>
                </div>
                <div className="bg-white rounded-2xl p-5 shadow-2xl">
                  <a href="https://wa.me/85297731440" target="_blank" rel="noopener noreferrer">
                    <img
                      src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=https://wa.me/85297731440&color=0f172a&bgcolor=FFFFFF&margin=8"
                      alt="WhatsApp QR Code"
                      className="w-44 h-44 rounded-lg"
                    />
                  </a>
                </div>
                <div className="flex flex-col gap-3 w-full">
                  <a href="https://wa.me/85297731440"
                    className="flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1eb85a] text-white font-bold py-3.5 rounded-xl transition-colors text-sm">
                    <MessageCircle className="w-4 h-4" /> Message on WhatsApp
                  </a>
                  <a href="tel:+85297731440"
                    className="flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold py-3.5 rounded-xl transition-colors text-sm">
                    <Phone className="w-4 h-4" /> Call +852 9773 1440
                  </a>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                  </span>
                  <span className="text-slate-400 text-xs">Available&nbsp;<span className="text-green-400 font-bold tracking-wide">24/7</span>&nbsp;—&nbsp;any hour, any day</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-slate-950 text-slate-400 py-14">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-10 mb-10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center text-white font-extrabold text-sm">B&C</div>
                <div>
                  <div className="text-white font-extrabold text-sm" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>B&C Handyman</div>
                  <div className="text-slate-500 text-xs tracking-widest">裝修維修</div>
                </div>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">Hong Kong's trusted contractor for painting, renovation, floor polishing and repairs since 2009.</p>
            </div>
            {/* Services */}
            <div>
              <div className="text-slate-300 font-bold text-sm mb-4 uppercase tracking-wider">Services</div>
              <ul className="space-y-2.5">
                {['Interior Painting', 'Floor Polishing', 'Renovation', 'Repair & Maintenance'].map(s => (
                  <li key={s}><a href="#services" className="text-slate-500 hover:text-orange-400 transition-colors text-sm">{s}</a></li>
                ))}
              </ul>
            </div>
            {/* Contact */}
            <div>
              <div className="text-slate-300 font-bold text-sm mb-4 uppercase tracking-wider">Contact</div>
              <ul className="space-y-2.5 text-sm">
                <li><a href="https://wa.me/85297731440" className="text-slate-500 hover:text-orange-400 transition-colors">WhatsApp: +852 9773 1440</a></li>
                <li><a href="mailto:Balasidhu9@gmail.com" className="text-slate-500 hover:text-orange-400 transition-colors">Balasidhu9@gmail.com</a></li>
                <li className="text-slate-500 flex items-center gap-1.5">
                  <span className="font-bold text-orange-500">24</span>hrs ·&nbsp;
                  <span className="font-bold text-orange-500">7</span>days ·&nbsp;
                  <span className="font-bold text-orange-500">365</span>days
                </li>
                <li className="text-slate-600">HK Island · Kowloon · NT</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
            <span className="text-slate-600 text-xs">© {new Date().getFullYear()} B&C Handyman 裝修維修. All rights reserved.</span>
            <Link href="/dashboard" className="flex items-center gap-1.5 text-slate-700 hover:text-slate-500 transition-colors text-xs">
              <LayoutDashboard className="w-3.5 h-3.5" /> Owner Dashboard
            </Link>
          </div>
        </div>
      </footer>

    </div>
  );
}
