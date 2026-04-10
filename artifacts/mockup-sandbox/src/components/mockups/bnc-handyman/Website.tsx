import React, { useState } from 'react';
import { 
  Building2, 
  Wrench, 
  PaintRoller, 
  Hammer, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Phone, 
  MessageCircle, 
  Mail,
  MapPin,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Website() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-orange-500/30">
      {/* Top Bar */}
      <div className="bg-stone-900 text-stone-300 py-2 px-4 text-xs sm:text-sm">
        <div className="container mx-auto flex justify-between items-center max-w-6xl">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-orange-500" /> Mon-Sat: 9:00 - 18:00</span>
            <span className="hidden sm:flex items-center gap-1.5"><MapPin className="w-4 h-4 text-orange-500" /> Serving Hong Kong Island, Kowloon & NT</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:+85298765432" className="hover:text-white transition-colors">ENG / 中文</a>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-stone-200">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-sm">
                B&C
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg tracking-tight leading-none">B&C Handyman</span>
                <span className="text-xs text-stone-500 font-medium tracking-widest mt-1">裝修維修</span>
              </div>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8 font-medium text-sm">
              <a href="#services" className="text-stone-600 hover:text-orange-600 transition-colors">Services</a>
              <a href="#about" className="text-stone-600 hover:text-orange-600 transition-colors">Why Us</a>
              <a href="#process" className="text-stone-600 hover:text-orange-600 transition-colors">How It Works</a>
              <a href="#reviews" className="text-stone-600 hover:text-orange-600 transition-colors">Reviews</a>
            </nav>

            <div className="hidden md:flex items-center gap-4">
              <a href="https://wa.me/85298765432" className="flex items-center gap-2 text-green-600 font-semibold hover:text-green-700 transition-colors">
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp Us</span>
              </a>
              <Button className="bg-orange-600 hover:bg-orange-700 text-white rounded-full px-6">
                Get Free Quote
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <button className="md:hidden p-2 text-stone-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-stone-100 absolute w-full px-4 py-6 shadow-xl flex flex-col gap-4">
            <a href="#services" className="text-stone-800 font-medium py-2 border-b border-stone-50">Services</a>
            <a href="#about" className="text-stone-800 font-medium py-2 border-b border-stone-50">Why Us</a>
            <a href="#process" className="text-stone-800 font-medium py-2 border-b border-stone-50">How It Works</a>
            <a href="#reviews" className="text-stone-800 font-medium py-2 border-b border-stone-50">Reviews</a>
            <div className="pt-4 flex flex-col gap-3">
              <Button variant="outline" className="w-full justify-center border-green-600 text-green-600 hover:bg-green-50">
                <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp: +852 9876 5432
              </Button>
              <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white">
                Get Free Quote
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/__mockup/images/bnc-hero.png" 
            alt="Professional handyman in HK apartment" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-stone-900/70 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/40 to-transparent"></div>
        </div>

        <div className="container relative z-10 mx-auto px-4 max-w-6xl">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-orange-400 text-sm font-medium mb-6">
              <CheckCircle2 className="w-4 h-4" /> Trusted by 1,000+ HK Homeowners
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Hong Kong's Most <span className="text-orange-500">Reliable</span> Handyman Service.
            </h1>
            <p className="text-lg md:text-xl text-stone-300 mb-10 leading-relaxed max-w-xl">
              From minor repairs to full flat renovations, B&C delivers professional craftsmanship with local expertise. Fast response, transparent pricing, no shortcuts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white h-14 px-8 text-base rounded-full shadow-lg shadow-orange-900/20">
                Get Your Free Quote
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 h-14 px-8 text-base rounded-full backdrop-blur-sm">
                <Phone className="w-4 h-4 mr-2" /> Call +852 9876 5432
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="relative z-20 -mt-12 mb-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-stone-100 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center mb-4 text-orange-600">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-stone-900 text-xl mb-1">Licensed</h3>
              <p className="text-sm text-stone-500">Registered HK Contractor</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center mb-4 text-orange-600">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-stone-900 text-xl mb-1">Fast Response</h3>
              <p className="text-sm text-stone-500">Quotes within 24 hours</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center mb-4 text-orange-600">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-stone-900 text-xl mb-1">15+ Years</h3>
              <p className="text-sm text-stone-500">Local HK Experience</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center mb-4 text-orange-600">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-stone-900 text-xl mb-1">Guaranteed</h3>
              <p className="text-sm text-stone-500">Quality Workmanship</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-stone-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-sm font-bold tracking-widest text-orange-600 uppercase mb-3">Our Services</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-stone-900 mb-6">Expert craftsmanship for every corner of your home.</h3>
            <p className="text-stone-600 text-lg">We specialize in essential home improvements tailored for Hong Kong's unique residential spaces.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Service 1 */}
            <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100">
              <div className="aspect-[4/3] overflow-hidden relative">
                <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-colors z-10"></div>
                <img src="/__mockup/images/bnc-painting.png" alt="Interior Painting" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur p-2.5 rounded-lg shadow-sm text-orange-600">
                  <PaintRoller className="w-6 h-6" />
                </div>
              </div>
              <div className="p-8">
                <h4 className="text-2xl font-bold text-stone-900 mb-3 group-hover:text-orange-600 transition-colors">Interior Painting</h4>
                <p className="text-stone-600 mb-6 leading-relaxed">Flawless finishes with premium anti-mold paints suited for HK humidity. From single rooms to entire apartments.</p>
                <a href="#contact" className="inline-flex items-center text-orange-600 font-semibold hover:gap-3 gap-2 transition-all">
                  Request Quote <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Service 2 */}
            <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100">
              <div className="aspect-[4/3] overflow-hidden relative">
                <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-colors z-10"></div>
                <img src="/__mockup/images/bnc-floor.png" alt="Floor Polishing" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur p-2.5 rounded-lg shadow-sm text-orange-600">
                  <div className="w-6 h-6 flex items-center justify-center font-bold font-serif">F</div>
                </div>
              </div>
              <div className="p-8">
                <h4 className="text-2xl font-bold text-stone-900 mb-3 group-hover:text-orange-600 transition-colors">Floor Polishing & Restoration</h4>
                <p className="text-stone-600 mb-6 leading-relaxed">Restore the original shine to your parquet or solid wood floors with dust-free sanding and durable sealant application.</p>
                <a href="#contact" className="inline-flex items-center text-orange-600 font-semibold hover:gap-3 gap-2 transition-all">
                  Request Quote <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Service 3 */}
            <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100">
              <div className="aspect-[4/3] overflow-hidden relative">
                <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-colors z-10"></div>
                <img src="/__mockup/images/bnc-reno.png" alt="Renovation Work" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur p-2.5 rounded-lg shadow-sm text-orange-600">
                  <Hammer className="w-6 h-6" />
                </div>
              </div>
              <div className="p-8">
                <h4 className="text-2xl font-bold text-stone-900 mb-3 group-hover:text-orange-600 transition-colors">Renovation Projects</h4>
                <p className="text-stone-600 mb-6 leading-relaxed">Kitchen and bathroom upgrades, custom cabinetry, tiling, and complete flat makeovers managed from start to finish.</p>
                <a href="#contact" className="inline-flex items-center text-orange-600 font-semibold hover:gap-3 gap-2 transition-all">
                  Request Quote <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Service 4 */}
            <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100">
              <div className="aspect-[4/3] overflow-hidden relative">
                <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-colors z-10"></div>
                <img src="/__mockup/images/bnc-repair.png" alt="Repair & Maintenance" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur p-2.5 rounded-lg shadow-sm text-orange-600">
                  <Wrench className="w-6 h-6" />
                </div>
              </div>
              <div className="p-8">
                <h4 className="text-2xl font-bold text-stone-900 mb-3 group-hover:text-orange-600 transition-colors">Repair & Maintenance</h4>
                <p className="text-stone-600 mb-6 leading-relaxed">Water leaks, plumbing fixtures, electrical repairs, concrete spalling, and general odd jobs handled efficiently.</p>
                <a href="#contact" className="inline-flex items-center text-orange-600 font-semibold hover:gap-3 gap-2 transition-all">
                  Request Quote <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-24 bg-white border-y border-stone-200">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="md:w-1/2">
              <h2 className="text-sm font-bold tracking-widest text-orange-600 uppercase mb-3">How It Works</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-stone-900 mb-6">Simple, transparent process. No hidden fees.</h3>
              <p className="text-stone-600 text-lg mb-8">We know managing renovations in Hong Kong can be stressful. We've streamlined our process to keep you informed and confident at every step.</p>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-full bg-stone-900 text-white flex items-center justify-center font-bold">1</div>
                  <div>
                    <h4 className="text-xl font-bold text-stone-900 mb-2">WhatsApp or Call</h4>
                    <p className="text-stone-600">Send us photos of your issue or space. We'll provide a preliminary estimate quickly.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-full bg-stone-900 text-white flex items-center justify-center font-bold">2</div>
                  <div>
                    <h4 className="text-xl font-bold text-stone-900 mb-2">Site Visit & Quote</h4>
                    <p className="text-stone-600">For larger jobs, we conduct a free site visit to provide an accurate, fixed-price quote.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-full bg-orange-600 text-white flex items-center justify-center font-bold shadow-lg shadow-orange-600/30">3</div>
                  <div>
                    <h4 className="text-xl font-bold text-stone-900 mb-2">Work Commences</h4>
                    <p className="text-stone-600">Our skilled team arrives on time, protects your belongings, and completes the job to standard.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="md:w-1/2 bg-stone-100 rounded-3xl p-8 lg:p-12">
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-stone-200">
                <div className="flex items-center gap-4 border-b border-stone-100 pb-4 mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <div className="font-bold text-stone-900">B&C Handyman</div>
                    <div className="text-xs text-green-600 font-medium">Online</div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-stone-100 rounded-2xl rounded-tl-none p-3 max-w-[85%] text-sm text-stone-800">
                    Hi, I have a leaky pipe under my kitchen sink in Mid-Levels. Can you help?
                  </div>
                  <div className="bg-green-50 border border-green-100 rounded-2xl rounded-tr-none p-3 max-w-[85%] ml-auto text-sm text-stone-800">
                    Hello! Yes, we can help with that. Could you send a quick photo of the pipes? We have a plumber available tomorrow morning.
                  </div>
                </div>
                <Button className="w-full mt-6 bg-[#25D366] hover:bg-[#20bd5a] text-white">
                  Message Us on WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-24 bg-stone-900 text-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-sm font-bold tracking-widest text-orange-500 uppercase mb-3">Client Reviews</h2>
            <h3 className="text-3xl md:text-4xl font-bold mb-6">Trusted by neighbors across Hong Kong.</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-stone-800 p-8 rounded-2xl border border-stone-700">
              <div className="flex text-orange-500 mb-4">
                {[1,2,3,4,5].map(i => <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
              </div>
              <p className="text-stone-300 mb-6 italic">"Excellent service. They repainted our 3-bedroom flat in Taikoo Shing. Very clean, fast, and the price was exactly what they quoted upfront. Highly recommend!"</p>
              <div>
                <div className="font-bold">Sarah T.</div>
                <div className="text-stone-500 text-sm">Taikoo Shing</div>
              </div>
            </div>
            <div className="bg-stone-800 p-8 rounded-2xl border border-stone-700">
              <div className="flex text-orange-500 mb-4">
                {[1,2,3,4,5].map(i => <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
              </div>
              <p className="text-stone-300 mb-6 italic">"B&C polished the hardwood floors in our Mid-Levels apartment before we moved in. The difference is night and day. Very professional crew."</p>
              <div>
                <div className="font-bold">Michael W.</div>
                <div className="text-stone-500 text-sm">Mid-Levels</div>
              </div>
            </div>
            <div className="bg-stone-800 p-8 rounded-2xl border border-stone-700">
              <div className="flex text-orange-500 mb-4">
                {[1,2,3,4,5].map(i => <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
              </div>
              <p className="text-stone-300 mb-6 italic">"Had an emergency leak in my bathroom on a Sunday. They replied on WhatsApp within minutes and fixed it the same day. Lifesavers."</p>
              <div>
                <div className="font-bold">Jason L.</div>
                <div className="text-stone-500 text-sm">Tseung Kwan O</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / Contact Section */}
      <section id="contact" className="py-24 bg-orange-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="bg-white rounded-3xl p-8 md:p-12 lg:p-16 shadow-2xl">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">Ready to fix it?</h2>
                <p className="text-lg text-stone-600 mb-8">Get a free, no-obligation quote for your project today. We respond to all inquiries within 24 hours.</p>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 shrink-0">
                      <MessageCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-sm text-stone-500 font-medium">WhatsApp Us (Fastest)</div>
                      <a href="https://wa.me/85298765432" className="text-xl font-bold text-stone-900 hover:text-green-600 transition-colors">+852 9876 5432</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-sm text-stone-500 font-medium">Call Us</div>
                      <a href="tel:+85298765432" className="text-xl font-bold text-stone-900 hover:text-orange-600 transition-colors">+852 9876 5432</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-sm text-stone-500 font-medium">Email Us</div>
                      <a href="mailto:hello@bnchandyman.hk" className="text-xl font-bold text-stone-900 hover:text-blue-600 transition-colors">hello@bnchandyman.hk</a>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-stone-50 p-8 rounded-2xl border border-stone-200">
                <h3 className="text-xl font-bold text-stone-900 mb-6">Service Areas</h3>
                <div className="space-y-4">
                  <div>
                    <div className="font-bold text-stone-800 mb-1">Hong Kong Island</div>
                    <div className="text-sm text-stone-600">Central, Mid-Levels, Happy Valley, Quarry Bay, Chai Wan, Southern District</div>
                  </div>
                  <div>
                    <div className="font-bold text-stone-800 mb-1">Kowloon</div>
                    <div className="text-sm text-stone-600">Tsim Sha Tsui, Mong Kok, Kowloon Tong, Kwun Tong, Olympic</div>
                  </div>
                  <div>
                    <div className="font-bold text-stone-800 mb-1">New Territories</div>
                    <div className="text-sm text-stone-600">Tseung Kwan O, Sha Tin, Tsuen Wan, Sai Kung (Selected areas)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-400 py-12 border-t border-stone-900">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-orange-600 rounded flex items-center justify-center text-white font-bold text-sm">
                  B&C
                </div>
                <span className="font-bold text-white text-lg tracking-tight">B&C Handyman</span>
              </div>
              <p className="max-w-sm text-sm">Hong Kong's trusted professional renovation and maintenance service. Quality craftsmanship, transparent pricing, and reliable service.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#services" className="hover:text-orange-500 transition-colors">Our Services</a></li>
                <li><a href="#about" className="hover:text-orange-500 transition-colors">Why Choose Us</a></li>
                <li><a href="#reviews" className="hover:text-orange-500 transition-colors">Client Reviews</a></li>
                <li><a href="#contact" className="hover:text-orange-500 transition-colors">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-orange-500 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Licensing Info</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-stone-800 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; {new Date().getFullYear()} B&C Handyman (Hong Kong). All rights reserved.</p>
            <p className="text-stone-500">Business Registration: 12345678-000</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
