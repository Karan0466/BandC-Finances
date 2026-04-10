import React from 'react';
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
  Star
} from 'lucide-react';

export function Website() {
  return (
    <div className="min-h-screen bg-white text-stone-900 font-sans">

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
          src="/__mockup/images/bnc-hero.png"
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
                  href="#contact"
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
                  src="/__mockup/images/bnc-painting.png"
                  alt="Interior Painting"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2.5 mb-2">
                  <PaintRoller className="w-5 h-5 text-orange-600" />
                  <h3 className="text-lg font-bold text-stone-900">Interior Painting</h3>
                </div>
                <p className="text-stone-500 text-sm leading-relaxed mb-4">
                  Premium anti-mold paints suited for Hong Kong's humidity. Single rooms to full apartments.
                </p>
                <a href="#contact" className="inline-flex items-center text-orange-600 text-sm font-semibold gap-1 hover:gap-2 transition-all">
                  Request Quote <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Floor */}
            <div className="group bg-white rounded-2xl overflow-hidden border border-stone-200 hover:shadow-lg transition-shadow duration-300">
              <div className="h-52 overflow-hidden">
                <img
                  src="/__mockup/images/bnc-floor.png"
                  alt="Floor Polishing"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-5 h-5 flex items-center justify-center text-orange-600 font-bold text-base">木</div>
                  <h3 className="text-lg font-bold text-stone-900">Floor Polishing</h3>
                </div>
                <p className="text-stone-500 text-sm leading-relaxed mb-4">
                  Restore your parquet or solid wood floors with dust-free sanding and durable sealant.
                </p>
                <a href="#contact" className="inline-flex items-center text-orange-600 text-sm font-semibold gap-1 hover:gap-2 transition-all">
                  Request Quote <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Renovation */}
            <div className="group bg-white rounded-2xl overflow-hidden border border-stone-200 hover:shadow-lg transition-shadow duration-300">
              <div className="h-52 overflow-hidden">
                <img
                  src="/__mockup/images/bnc-reno.png"
                  alt="Renovation"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2.5 mb-2">
                  <Hammer className="w-5 h-5 text-orange-600" />
                  <h3 className="text-lg font-bold text-stone-900">Renovation</h3>
                </div>
                <p className="text-stone-500 text-sm leading-relaxed mb-4">
                  Kitchen, bathroom, tiling, cabinetry, and full flat makeovers — managed end to end.
                </p>
                <a href="#contact" className="inline-flex items-center text-orange-600 text-sm font-semibold gap-1 hover:gap-2 transition-all">
                  Request Quote <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Repair */}
            <div className="group bg-white rounded-2xl overflow-hidden border border-stone-200 hover:shadow-lg transition-shadow duration-300">
              <div className="h-52 overflow-hidden">
                <img
                  src="/__mockup/images/bnc-repair.png"
                  alt="Repair & Maintenance"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2.5 mb-2">
                  <Wrench className="w-5 h-5 text-orange-600" />
                  <h3 className="text-lg font-bold text-stone-900">Repair &amp; Maintenance</h3>
                </div>
                <p className="text-stone-500 text-sm leading-relaxed mb-4">
                  Leaks, plumbing, electrical faults, spalling concrete, and general odd jobs done quickly.
                </p>
                <a href="#contact" className="inline-flex items-center text-orange-600 text-sm font-semibold gap-1 hover:gap-2 transition-all">
                  Request Quote <ChevronRight className="w-4 h-4" />
                </a>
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
            {/* Left — contact details */}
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

            {/* Right — QR code + buttons */}
            <div className="flex flex-col items-center gap-5">
              {/* WhatsApp QR Code */}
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
