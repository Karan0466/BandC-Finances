import React, { useState } from 'react';
import {
  PaintRoller,
  Hammer,
  Wrench,
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  ChevronRight,
  ShieldCheck,
  Clock,
  Star,
  X,
  Calculator,
  Ruler,
  ChevronDown,
  ChevronUp,
  Zap
} from 'lucide-react';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

type ServiceKey = 'painting' | 'floor' | 'renovation' | 'repair';

interface ServiceConfig {
  name: string;
  nameZh: string;
  icon: React.ReactNode;
  pricePerSqFt: { low: number; high: number };
  unit: string;
  tip: string;
  color: string;
}

const SERVICES: Record<ServiceKey, ServiceConfig> = {
  painting: {
    name: 'Interior Painting',
    nameZh: '油漆工程',
    icon: <PaintRoller className="w-5 h-5" />,
    pricePerSqFt: { low: 12, high: 22 },
    unit: 'sq ft',
    tip: 'Includes primer coat, 2 finish coats, masking & drop sheets.',
    color: 'bg-orange-50 text-orange-600 border-orange-200',
  },
  floor: {
    name: 'Floor Polishing',
    nameZh: '地板拋光',
    icon: <span className="font-bold text-base">木</span>,
    pricePerSqFt: { low: 18, high: 32 },
    unit: 'sq ft',
    tip: 'Includes dust-free sanding, 2 coats of sealant, buffing.',
    color: 'bg-amber-50 text-amber-600 border-amber-200',
  },
  renovation: {
    name: 'Renovation',
    nameZh: '裝修工程',
    icon: <Hammer className="w-5 h-5" />,
    pricePerSqFt: { low: 80, high: 180 },
    unit: 'sq ft',
    tip: 'Full renovation including materials, labour & project management.',
    color: 'bg-blue-50 text-blue-600 border-blue-200',
  },
  repair: {
    name: 'Repair & Maintenance',
    nameZh: '維修保養',
    icon: <Wrench className="w-5 h-5" />,
    pricePerSqFt: { low: 8, high: 15 },
    unit: 'sq ft',
    tip: 'Estimated range. Repairs are often quoted by job — contact us for a free assessment.',
    color: 'bg-slate-50 text-slate-600 border-slate-200',
  },
};

const formatHKD = (val: number) =>
  new Intl.NumberFormat('en-HK', { style: 'currency', currency: 'HKD', minimumFractionDigits: 0 }).format(val);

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

  function handleEstimate(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;
    setStep('result');
  }

  function buildWhatsApp() {
    const lines = [
      `Hi B&C Handyman, I'd like a quote for:`,
      ``,
      `🔧 Service: ${cfg.name} (${cfg.nameZh})`,
      `📐 Area: ${numSqft} sq ft`,
      `💰 Estimated range: ${formatHKD(low)} – ${formatHKD(high)}`,
      name ? `👤 Name: ${name}` : '',
      notes ? `📝 Notes: ${notes}` : '',
      ``,
      `Please confirm availability and final pricing. Thank you!`,
    ].filter(l => l !== null).join('\n');
    return `https://wa.me/85297731440?text=${encodeURIComponent(lines)}`;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-stone-900/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">

        {/* Header */}
        <div className="bg-stone-900 text-white px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-orange-600 rounded-lg flex items-center justify-center">
                {cfg.icon}
              </div>
              <div>
                <div className="font-bold text-base">{cfg.name}</div>
                <div className="text-stone-400 text-xs">{cfg.nameZh} · Instant Estimate</div>
              </div>
            </div>
            <button onClick={onClose} className="text-stone-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-stone-800">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {step === 'form' ? (
          <form onSubmit={handleEstimate} className="p-6 space-y-5">
            {/* Sq ft input */}
            <div>
              <label className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2 block">
                Area Size (Square Feet)
              </label>
              <div className="relative">
                <Ruler className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                <input
                  type="number"
                  min="1"
                  step="1"
                  placeholder="e.g. 500"
                  value={sqft}
                  onChange={e => setSqft(e.target.value)}
                  className="w-full pl-10 pr-16 py-3 rounded-xl border-2 border-stone-200 focus:border-orange-500 focus:outline-none text-stone-900 font-semibold text-lg transition-colors"
                  autoFocus
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 text-sm font-medium">sq ft</span>
              </div>
              {/* Live preview */}
              {isValid && (
                <div className="mt-3 bg-orange-50 border border-orange-200 rounded-xl px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-orange-700">
                    <Zap className="w-4 h-4" />
                    <span className="text-sm font-semibold">Instant estimate</span>
                  </div>
                  <div className="text-orange-800 font-bold text-base">
                    {formatHKD(low)} – {formatHKD(high)}
                  </div>
                </div>
              )}
              <p className="text-xs text-stone-400 mt-2">{cfg.tip}</p>
            </div>

            {/* Name */}
            <div>
              <label className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2 block">
                Your Name <span className="text-stone-300 font-normal normal-case">(optional)</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Mr Chan"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border-2 border-stone-200 focus:border-orange-500 focus:outline-none text-stone-900 transition-colors text-sm"
              />
            </div>

            {/* Notes */}
            <div>
              <label className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2 block">
                Additional Notes <span className="text-stone-300 font-normal normal-case">(optional)</span>
              </label>
              <textarea
                rows={2}
                placeholder="e.g. 3-bedroom flat in Wan Chai, walls only"
                value={notes}
                onChange={e => setNotes(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border-2 border-stone-200 focus:border-orange-500 focus:outline-none text-stone-900 transition-colors text-sm resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={!isValid}
              className="w-full py-3.5 rounded-xl font-bold text-sm bg-orange-600 hover:bg-orange-700 disabled:opacity-40 disabled:cursor-not-allowed text-white transition-colors flex items-center justify-center gap-2"
            >
              <Calculator className="w-4 h-4" />
              Calculate My Estimate
            </button>
          </form>
        ) : (
          <div className="p-6 space-y-5">
            {/* Result banner */}
            <div className="bg-gradient-to-br from-stone-900 to-stone-800 rounded-2xl p-5 text-white text-center">
              <div className="text-xs text-stone-400 uppercase tracking-wider mb-1">Estimated Price Range</div>
              <div className="text-3xl font-extrabold mb-1">{formatHKD(low)} – {formatHKD(high)}</div>
              <div className="text-stone-400 text-sm">for {numSqft} sq ft · {cfg.name}</div>
            </div>

            {/* Breakdown */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-stone-50 rounded-xl p-3">
                <div className="text-xs text-stone-400 mb-1">Area</div>
                <div className="font-bold text-stone-900 text-sm">{numSqft} sq ft</div>
              </div>
              <div className="bg-stone-50 rounded-xl p-3">
                <div className="text-xs text-stone-400 mb-1">Rate (Low)</div>
                <div className="font-bold text-stone-900 text-sm">HK${cfg.pricePerSqFt.low}/sqft</div>
              </div>
              <div className="bg-stone-50 rounded-xl p-3">
                <div className="text-xs text-stone-400 mb-1">Rate (High)</div>
                <div className="font-bold text-stone-900 text-sm">HK${cfg.pricePerSqFt.high}/sqft</div>
              </div>
            </div>

            <p className="text-xs text-stone-400 text-center leading-relaxed">
              This is an automated estimate. Final pricing depends on site conditions, materials and access. Contact us for a free on-site quote.
            </p>

            {/* CTA buttons */}
            <div className="space-y-3">
              <a
                href={buildWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-3.5 px-6 rounded-xl transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Send Quote Request via WhatsApp
              </a>
              <a
                href="tel:+85297731440"
                className="flex items-center justify-center gap-3 w-full bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold py-3 px-6 rounded-xl transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                Call +852 9773 1440
              </a>
            </div>

            <button
              onClick={() => setStep('form')}
              className="w-full text-stone-400 hover:text-stone-600 text-xs flex items-center justify-center gap-1 transition-colors"
            >
              <ChevronUp className="w-3 h-3" /> Edit estimate
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Website() {
  const [quoteService, setQuoteService] = useState<ServiceKey | null>(null);

  return (
    <div className="min-h-screen bg-white text-stone-900 font-sans">

      {quoteService && (
        <QuoteModal service={quoteService} onClose={() => setQuoteService(null)} />
      )}

      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white border-b border-stone-200">
        <div className="max-w-5xl mx-auto px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-orange-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
              B&C
            </div>
            <div>
              <div className="font-bold text-base leading-none">B&C Handyman</div>
              <div className="text-[10px] text-stone-400 tracking-widest mt-0.5">裝修維修</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600">
            <a href="#services" className="hover:text-orange-600 transition-colors">Services</a>
            <a href="#why" className="hover:text-orange-600 transition-colors">Why Us</a>
            <a href="#contact" className="hover:text-orange-600 transition-colors">Contact</a>
          </nav>
          <a
            href="https://wa.me/85297731440"
            className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp: +852 9773 1440
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative h-[520px] overflow-hidden">
        <img
          src={`${BASE}/images/bnc-hero.png`}
          alt="B&C Handyman professional at work"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900/80 via-stone-900/50 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-5xl mx-auto px-6 w-full">
            <div className="max-w-xl">
              <p className="text-orange-400 font-semibold text-sm tracking-wider uppercase mb-3">
                Hong Kong's Trusted Handyman
              </p>
              <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-5">
                Quality repairs &amp; renovation, done right.
              </h1>
              <p className="text-stone-300 text-lg mb-8 leading-relaxed">
                Painting, floor polishing, renovation, and repairs — all handled by experienced local professionals.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#services"
                  className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-3 rounded-full transition-colors text-sm"
                >
                  Get a Free Quote
                </a>
                <a
                  href="tel:+85297731440"
                  className="flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white border border-white/30 font-semibold px-6 py-3 rounded-full transition-colors text-sm backdrop-blur-sm"
                >
                  <Phone className="w-4 h-4" />
                  +852 9773 1440
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-stone-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-stone-900 mb-3">Our Services</h2>
            <p className="text-stone-500 text-base max-w-lg mx-auto">
              Specialist services for Hong Kong homes and commercial spaces.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Painting */}
            <div className="group bg-white rounded-2xl overflow-hidden border border-stone-200 hover:shadow-lg transition-shadow duration-300">
              <div className="h-52 overflow-hidden">
                <img
                  src={`${BASE}/images/bnc-painting.png`}
                  alt="Interior Painting"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2.5 mb-2">
                  <PaintRoller className="w-5 h-5 text-orange-600" />
                  <h3 className="text-lg font-bold text-stone-900">Interior Painting</h3>
                </div>
                <p className="text-stone-500 text-sm leading-relaxed mb-2">
                  Premium anti-mold paints suited for Hong Kong's humidity. Single rooms to full apartments.
                </p>
                <div className="flex items-center gap-1.5 mb-4">
                  <span className="text-xs bg-orange-50 text-orange-600 border border-orange-200 rounded-full px-2.5 py-0.5 font-medium">HK$12–22 / sq ft</span>
                </div>
                <button
                  onClick={() => setQuoteService('painting')}
                  className="inline-flex items-center text-orange-600 text-sm font-semibold gap-1 hover:gap-2 transition-all"
                >
                  <Calculator className="w-4 h-4" /> Get Instant Estimate <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Floor */}
            <div className="group bg-white rounded-2xl overflow-hidden border border-stone-200 hover:shadow-lg transition-shadow duration-300">
              <div className="h-52 overflow-hidden">
                <img
                  src={`${BASE}/images/bnc-floor.png`}
                  alt="Floor Polishing"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="text-orange-600 font-bold text-base">木</span>
                  <h3 className="text-lg font-bold text-stone-900">Floor Polishing</h3>
                </div>
                <p className="text-stone-500 text-sm leading-relaxed mb-2">
                  Restore your parquet or solid wood floors with dust-free sanding and durable sealant.
                </p>
                <div className="flex items-center gap-1.5 mb-4">
                  <span className="text-xs bg-amber-50 text-amber-600 border border-amber-200 rounded-full px-2.5 py-0.5 font-medium">HK$18–32 / sq ft</span>
                </div>
                <button
                  onClick={() => setQuoteService('floor')}
                  className="inline-flex items-center text-orange-600 text-sm font-semibold gap-1 hover:gap-2 transition-all"
                >
                  <Calculator className="w-4 h-4" /> Get Instant Estimate <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Renovation */}
            <div className="group bg-white rounded-2xl overflow-hidden border border-stone-200 hover:shadow-lg transition-shadow duration-300">
              <div className="h-52 overflow-hidden">
                <img
                  src={`${BASE}/images/bnc-reno.png`}
                  alt="Renovation"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2.5 mb-2">
                  <Hammer className="w-5 h-5 text-orange-600" />
                  <h3 className="text-lg font-bold text-stone-900">Renovation</h3>
                </div>
                <p className="text-stone-500 text-sm leading-relaxed mb-2">
                  Kitchen, bathroom, tiling, cabinetry, and full flat makeovers — managed end to end.
                </p>
                <div className="flex items-center gap-1.5 mb-4">
                  <span className="text-xs bg-blue-50 text-blue-600 border border-blue-200 rounded-full px-2.5 py-0.5 font-medium">HK$80–180 / sq ft</span>
                </div>
                <button
                  onClick={() => setQuoteService('renovation')}
                  className="inline-flex items-center text-orange-600 text-sm font-semibold gap-1 hover:gap-2 transition-all"
                >
                  <Calculator className="w-4 h-4" /> Get Instant Estimate <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Repair */}
            <div className="group bg-white rounded-2xl overflow-hidden border border-stone-200 hover:shadow-lg transition-shadow duration-300">
              <div className="h-52 overflow-hidden">
                <img
                  src={`${BASE}/images/bnc-repair.png`}
                  alt="Repair & Maintenance"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2.5 mb-2">
                  <Wrench className="w-5 h-5 text-orange-600" />
                  <h3 className="text-lg font-bold text-stone-900">Repair &amp; Maintenance</h3>
                </div>
                <p className="text-stone-500 text-sm leading-relaxed mb-2">
                  Leaks, plumbing, electrical faults, spalling concrete, and general odd jobs done quickly.
                </p>
                <div className="flex items-center gap-1.5 mb-4">
                  <span className="text-xs bg-slate-50 text-slate-600 border border-slate-200 rounded-full px-2.5 py-0.5 font-medium">HK$8–15 / sq ft</span>
                </div>
                <button
                  onClick={() => setQuoteService('repair')}
                  className="inline-flex items-center text-orange-600 text-sm font-semibold gap-1 hover:gap-2 transition-all"
                >
                  <Calculator className="w-4 h-4" /> Get Instant Estimate <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section id="why" className="py-16 bg-white border-y border-stone-100">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-10 text-center">
            <div>
              <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShieldCheck className="w-6 h-6 text-orange-600" />
              </div>
              <h4 className="font-bold text-stone-900 text-lg mb-2">Licensed &amp; Insured</h4>
              <p className="text-stone-500 text-sm leading-relaxed">Registered HK contractor with full public liability coverage on every job.</p>
            </div>
            <div>
              <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              <h4 className="font-bold text-stone-900 text-lg mb-2">Fast Response</h4>
              <p className="text-stone-500 text-sm leading-relaxed">Reply within 2 hours via WhatsApp. Quote within 24 hours. Emergency callouts available.</p>
            </div>
            <div>
              <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-6 h-6 text-orange-600" />
              </div>
              <h4 className="font-bold text-stone-900 text-lg mb-2">15+ Years Experience</h4>
              <p className="text-stone-500 text-sm leading-relaxed">Trusted by over 1,000 Hong Kong homeowners across HK Island, Kowloon &amp; NT.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-stone-900 text-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl font-bold mb-4">Get a free quote today.</h2>
              <p className="text-stone-400 text-base leading-relaxed mb-8">
                Send us a WhatsApp message with photos of your project and we'll get back to you fast with a clear, no-surprise price.
              </p>
              <div className="space-y-5">
                <a href="https://wa.me/85297731440" className="flex items-center gap-4 group">
                  <div className="w-11 h-11 bg-[#25D366]/20 rounded-full flex items-center justify-center text-[#25D366] shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-stone-500 font-medium uppercase tracking-wide">WhatsApp (Fastest)</div>
                    <div className="text-white font-bold text-lg group-hover:text-[#25D366] transition-colors">+852 9773 1440</div>
                  </div>
                </a>
                <a href="tel:+85297731440" className="flex items-center gap-4 group">
                  <div className="w-11 h-11 bg-orange-600/20 rounded-full flex items-center justify-center text-orange-500 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-stone-500 font-medium uppercase tracking-wide">Call Us</div>
                    <div className="text-white font-bold text-lg group-hover:text-orange-500 transition-colors">+852 9773 1440</div>
                  </div>
                </a>
                <a href="mailto:Balasidhu9@gmail.com" className="flex items-center gap-4 group">
                  <div className="w-11 h-11 bg-stone-700 rounded-full flex items-center justify-center text-stone-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-stone-500 font-medium uppercase tracking-wide">Email</div>
                    <div className="text-white font-bold text-base group-hover:text-orange-400 transition-colors">Balasidhu9@gmail.com</div>
                  </div>
                </a>
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 bg-stone-700 rounded-full flex items-center justify-center text-stone-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-stone-500 font-medium uppercase tracking-wide">Service Area</div>
                    <div className="text-stone-300 font-medium">Hong Kong Island · Kowloon · New Territories</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center gap-5">
              <div className="bg-white rounded-2xl p-5 flex flex-col items-center gap-3 w-full shadow-xl">
                <div className="flex items-center gap-2 text-stone-700 font-semibold text-sm">
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  Scan to chat on WhatsApp
                </div>
                <a href="https://wa.me/85297731440" target="_blank" rel="noopener noreferrer">
                  <img
                    src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=https://wa.me/85297731440&color=000000&bgcolor=FFFFFF&margin=8"
                    alt="WhatsApp QR Code — B&C Handyman"
                    className="w-44 h-44 rounded-lg"
                  />
                </a>
                <p className="text-stone-400 text-xs text-center">Point your phone camera at the code<br />to open a WhatsApp chat instantly</p>
              </div>
              <a
                href="https://wa.me/85297731440"
                className="flex items-center justify-center gap-3 w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-base py-4 px-8 rounded-2xl transition-colors shadow-lg shadow-green-900/30"
              >
                <MessageCircle className="w-5 h-5" />
                Message on WhatsApp
              </a>
              <a
                href="tel:+85297731440"
                className="flex items-center justify-center gap-3 w-full bg-orange-600 hover:bg-orange-700 text-white font-bold text-base py-4 px-8 rounded-2xl transition-colors shadow-lg shadow-orange-900/30"
              >
                <Phone className="w-5 h-5" />
                Call +852 9773 1440
              </a>
              <p className="text-stone-500 text-xs">Mon – Sat, 9:00am – 6:00pm</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-500 text-sm py-6">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-orange-600 rounded flex items-center justify-center text-white font-bold text-xs">B&C</div>
            <span className="text-stone-400 font-medium">B&amp;C Handyman 裝修維修</span>
          </div>
          <span>© {new Date().getFullYear()} B&amp;C Handyman. All rights reserved.</span>
        </div>
      </footer>

    </div>
  );
}
