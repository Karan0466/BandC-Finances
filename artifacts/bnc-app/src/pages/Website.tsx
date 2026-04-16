import React, { useState } from 'react';
import {
  PaintRoller, Hammer, Wrench, Phone, MessageCircle, Mail, MapPin,
  ChevronRight, ShieldCheck, Clock, Star, X, Calculator, Ruler,
  ChevronUp, ChevronDown, Zap, CheckCircle2, ArrowRight, BadgeCheck, Users, Briefcase, LayoutDashboard
} from 'lucide-react';
import { Link } from 'wouter';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

type ServiceKey = 'painting' | 'floor' | 'renovation' | 'repair';

interface ServiceConfig {
  name: string; nameZh: string; icon: React.ReactNode;
  pricePerSqFt: { low: number; high: number }; tip: string;
  accentFrom: string; accentTo: string; badge: string;
  includes: string[];
  examples: string[];
}

const SERVICES: Record<ServiceKey, ServiceConfig> = {
  painting: {
    name: 'Interior Painting', nameZh: '油漆工程',
    icon: <PaintRoller className="w-6 h-6" />,
    pricePerSqFt: { low: 28.75, high: 32.5 },
    tip: 'Includes primer, 2 finish coats, masking & drop sheets.',
    accentFrom: 'from-orange-500', accentTo: 'to-amber-400',
    badge: 'HK$2,300–2,600 / 80 sq ft',
    includes: ['Primer coat on all surfaces', '2 full finish coats', 'Masking tape & drop sheet protection', 'Wall preparation & crack filling', 'Furniture moved & returned', 'Full cleanup on completion'],
    examples: ['3-room flat repaint — Wan Chai', 'Feature wall + ceiling — Taikoo Shing', 'Full apartment — Mid-Levels', 'Office interior — Kwun Tong'],
  },
  floor: {
    name: 'Floor Polishing', nameZh: '地板拋光',
    icon: <span className="font-bold text-xl leading-none">木</span>,
    pricePerSqFt: { low: 18, high: 32 },
    tip: 'Dust-free sanding, 2 coats sealant, buffing.',
    accentFrom: 'from-amber-500', accentTo: 'to-yellow-400',
    badge: 'HK$18–32 / sq ft',
    includes: ['Dust-free sanding machine', '2 coats of protective sealant', 'Machine buffing & high-gloss finish', 'Edge & corner hand detailing', 'Old varnish & stain removal', 'Final inspection & touch-up'],
    examples: ['Parquet restoration — Kennedy Town', 'Solid wood polish — Kowloon Tong', 'Hardwood buffing — Happy Valley', 'Living & dining room — Sai Kung'],
  },
  renovation: {
    name: 'Renovation', nameZh: '裝修工程',
    icon: <Hammer className="w-6 h-6" />,
    pricePerSqFt: { low: 80, high: 180 },
    tip: 'Full reno including materials, labour & management.',
    accentFrom: 'from-blue-600', accentTo: 'to-sky-400',
    badge: 'HK$80–180 / sq ft',
    includes: ['Full project management', 'Materials sourcing & delivery', 'Electrical & plumbing works', 'Carpentry & partitioning', 'Tiling & flooring installation', 'Painting & final finishing'],
    examples: ['2BR full renovation — Sha Tin', 'Kitchen & bathroom remodel — Sai Wan Ho', 'Office fit-out — Kwun Tong', 'Whole flat strip-out & rebuild — Yuen Long'],
  },
  repair: {
    name: 'Repair & Maintenance', nameZh: '維修保養',
    icon: <Wrench className="w-6 h-6" />,
    pricePerSqFt: { low: 8, high: 15 },
    tip: 'Estimate only — many repairs are priced by job.',
    accentFrom: 'from-slate-600', accentTo: 'to-slate-400',
    badge: 'HK$8–15 / sq ft',
    includes: ['Free on-site assessment', 'Leaking pipe & tap repairs', 'Electrical fault finding & fixing', 'Door, window & lock repairs', 'Wall patching & crack sealing', 'Fixture & appliance installation'],
    examples: ['Leaking pipe — North Point', 'Broken door hinge & lock — Yau Ma Tei', 'Light fixture replacement — Tsuen Wan', 'Ceiling water damage repair — Causeway Bay'],
  },
};

const formatHKD = (val: number) =>
  new Intl.NumberFormat('en-HK', { style: 'currency', currency: 'HKD', minimumFractionDigits: 0 }).format(val);

/* ── Expandable Service Card ────────────────────────────── */
function ServiceCard({ serviceKey, cfg, open, onToggle }: {
  serviceKey: ServiceKey;
  cfg: ServiceConfig;
  open: boolean;
  onToggle: () => void;
}) {
  const [sqft, setSqft] = useState('');
  const numSqft = parseFloat(sqft);
  const isValid = !isNaN(numSqft) && numSqft > 0;
  const low  = isValid ? Math.round(numSqft * cfg.pricePerSqFt.low)  : 0;
  const high = isValid ? Math.round(numSqft * cfg.pricePerSqFt.high) : 0;

  function buildWhatsApp() {
    const lines = [
      `Hi B&C Handyman, I'd like a quote for:`, ``,
      `🔧 Service: ${cfg.name} (${cfg.nameZh})`,
      isValid ? `📐 Area: ${numSqft} sq ft` : '',
      isValid ? `💰 Estimated range: ${formatHKD(low)} – ${formatHKD(high)}` : '',
      ``, `Please confirm availability and pricing. Thank you!`,
    ].filter(Boolean).join('\n');
    return `https://wa.me/85297731440?text=${encodeURIComponent(lines)}`;
  }

  return (
    <div className={`bg-white rounded-2xl overflow-hidden border transition-all duration-300 ${open ? 'border-orange-300 shadow-2xl shadow-orange-100' : 'border-slate-100 hover:border-slate-200 hover:shadow-xl'}`}>
      {/* Card image + click-to-expand header */}
      <button
        onClick={onToggle}
        className="w-full text-left focus:outline-none group"
      >
        <div className="h-52 overflow-hidden relative">
          <img
            src={`${BASE}/images/bnc-${serviceKey === 'painting' ? 'painting' : serviceKey === 'floor' ? 'floor' : serviceKey === 'renovation' ? 'reno' : 'repair'}.png`}
            alt={cfg.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className={`absolute top-4 left-4 bg-gradient-to-r ${cfg.accentFrom} ${cfg.accentTo} text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md`}>
            {cfg.badge}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className={`absolute bottom-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${open ? 'bg-orange-500 text-white rotate-180' : 'bg-white/90 text-slate-700'}`}>
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>
        <div className="px-6 pt-5 pb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 bg-gradient-to-br ${cfg.accentFrom} ${cfg.accentTo} rounded-xl flex items-center justify-center text-white shadow-sm`}>
              {cfg.icon}
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-lg leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{cfg.name}</h3>
              <div className="text-xs text-slate-400 font-medium">{cfg.nameZh}</div>
            </div>
          </div>
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full transition-colors ${open ? 'bg-orange-100 text-orange-600' : 'bg-slate-100 text-slate-500'}`}>
            {open ? 'Close' : 'View work'}
          </span>
        </div>
      </button>

      {/* Expanded content */}
      {open && (
        <div className="px-6 pb-7 space-y-6 border-t border-slate-100">
          <p className="text-slate-500 text-sm leading-relaxed pt-4">{cfg.tip}</p>

          {/* What's included */}
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">What's included</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {cfg.includes.map(item => (
                <div key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span className="text-sm text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Example jobs */}
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Recent jobs</div>
            <div className="flex flex-wrap gap-2">
              {cfg.examples.map(ex => (
                <span key={ex} className="text-xs bg-slate-50 border border-slate-200 text-slate-600 px-3 py-1.5 rounded-full font-medium">{ex}</span>
              ))}
            </div>
          </div>

          {/* Inline estimate calculator */}
          <div className="bg-slate-50 rounded-2xl p-5 space-y-3">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Quick estimate</div>
            <div className="relative">
              <Ruler className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="number" min="1" step="1" placeholder="Enter area in sq ft…"
                value={sqft} onChange={e => setSqft(e.target.value)}
                className="w-full pl-11 pr-16 py-3 rounded-xl border-2 border-slate-200 focus:border-orange-400 focus:outline-none text-slate-900 font-semibold text-base transition-colors bg-white"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium">sq ft</span>
            </div>
            {isValid && (
              <div className="bg-gradient-to-r from-orange-500 to-amber-400 rounded-xl px-5 py-3.5 flex items-center justify-between">
                <div className="flex items-center gap-2 text-white/90 text-sm font-semibold">
                  <Zap className="w-4 h-4" /> Estimate for {numSqft} sq ft
                </div>
                <div className="text-white font-extrabold text-xl" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {low === high ? formatHKD(low) : `${formatHKD(low)}–${formatHKD(high)}`}
                </div>
              </div>
            )}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-2.5">
            <a href={buildWhatsApp()} target="_blank" rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1eb85a] text-white font-bold py-3.5 rounded-xl transition-colors text-sm shadow-lg shadow-green-100">
              <MessageCircle className="w-4 h-4" /> Book via WhatsApp
            </a>
            <a href="tel:+85297731440"
              className="flex-1 flex items-center justify-center gap-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3.5 rounded-xl transition-colors text-sm">
              <Phone className="w-4 h-4" /> Call Us
            </a>
          </div>
          <p className="text-xs text-slate-400 text-center">Final price confirmed after free on-site visit · No obligation</p>
        </div>
      )}
    </div>
  );
}

/* ── Main Website ────────────────────────────────────────── */
export default function Website() {
  const [expandedService, setExpandedService] = useState<ServiceKey | null>(null);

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
              <ServiceCard
                key={key}
                serviceKey={key}
                cfg={cfg}
                open={expandedService === key}
                onToggle={() => setExpandedService(expandedService === key ? null : key)}
              />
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
