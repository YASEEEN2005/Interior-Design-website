import React, { useState } from 'react'
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react'

function Footer({ scrollToSection }) {
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false)

  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    if (newsletterEmail) {
      setNewsletterSubscribed(true)
      setNewsletterEmail('')
      setTimeout(() => setNewsletterSubscribed(false), 5000)
    }
  }

  return (
    <footer className="bg-primary-bg pt-28 pb-12 border-t border-border-line/50 relative z-10 overflow-hidden">
      {/* Large watermark brand logo background */}
      <div className="absolute bottom-[-20px] left-1/2 -translate-x-1/2 w-full text-center pointer-events-none select-none z-0 overflow-hidden hidden md:block">
        <span className="font-cormorant font-light text-[12vw] text-border-line/30 tracking-[0.2em] leading-none uppercase inline-block">LUXORA</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-20 border-b border-border-line/40 text-left">
        {/* Column 1: Logo & Studio Bio & Newsletter (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div onClick={() => scrollToSection('home')} className="flex items-center gap-3 cursor-pointer group">
            <div className="w-9 h-9 border border-accent-gold flex items-center justify-center rounded-sm">
              <span className="font-cormorant font-light text-lg text-accent-gold">L</span>
            </div>
            <div className="flex flex-col">
              <span className="font-playfair text-sm uppercase tracking-[0.2em] font-light leading-none">Luxora</span>
              <span className="font-inter text-[8px] uppercase tracking-[0.35em] text-text-main font-semibold mt-0.5">Interiors</span>
            </div>
          </div>
          <p className="text-text-main font-semibold text-xs leading-relaxed max-w-sm">
            We design timeless, elegant architectural sanctuaries tailored for the sophisticated mind. Our focus centers on noble materials, breathing spacing, and the natural orchestration of daylight.
          </p>
          
          <div className="flex items-center gap-6 text-xs text-text-main font-semibold mt-2">
            <a href="#" className="hover:text-accent-gold transition-colors duration-300">Instagram</a>
            <a href="#" className="hover:text-accent-gold transition-colors duration-300">Pinterest</a>
            <a href="#" className="hover:text-accent-gold transition-colors duration-300">Facebook</a>
          </div>

          {/* Newsletter Input (Moved under Bio for better density) */}
          <div className="mt-4 border-t border-border-line/40 pt-6 max-w-sm">
            <span className="block text-[9px] uppercase tracking-widest text-text-main font-bold mb-3">Newsletter Subscriptions</span>
            {newsletterSubscribed ? (
              <p className="text-[10px] text-accent-gold font-medium">Thank you for subscribing to our magazine curation.</p>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex border-b border-border-line pb-1.5 items-center justify-between">
                <input 
                  type="email" 
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter digital mail"
                  className="bg-transparent border-0 text-xs text-text-main font-semibold placeholder:text-text-secondary/60 focus:outline-none focus:ring-0 w-full pr-4"
                />
                <button type="submit" aria-label="Submit newsletter" className="text-accent-gold hover:translate-x-1 transition-transform cursor-pointer">
                  <ArrowRight size={14} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Column 2: Quick Links (Services & Atelier) (4 cols) */}
        <div className="lg:col-span-4 grid grid-cols-2 gap-8">
          <div>
            <h4 className="font-inter text-[10px] uppercase tracking-[0.25em] font-bold text-text-main mb-6">Services</h4>
            <ul className="space-y-3.5 text-xs text-text-main font-semibold">
              <li><button onClick={() => scrollToSection('services')} className="hover:text-accent-gold cursor-pointer transition-colors text-left">Residential Design</button></li>
              <li><button onClick={() => scrollToSection('services')} className="hover:text-accent-gold cursor-pointer transition-colors text-left">Commercial Lounges</button></li>
              <li><button onClick={() => scrollToSection('services')} className="hover:text-accent-gold cursor-pointer transition-colors text-left">Luxury Estates</button></li>
              <li><button onClick={() => scrollToSection('services')} className="hover:text-accent-gold cursor-pointer transition-colors text-left">Furniture Crafting</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-inter text-[10px] uppercase tracking-[0.25em] font-bold text-text-main mb-6">Atelier</h4>
            <ul className="space-y-3.5 text-xs text-text-main font-semibold">
              <li><button onClick={() => scrollToSection('about')} className="hover:text-accent-gold cursor-pointer transition-colors text-left">Our Philosophy</button></li>
              <li><button onClick={() => scrollToSection('projects')} className="hover:text-accent-gold cursor-pointer transition-colors text-left">Curated Portfolio</button></li>
              <li><button onClick={() => scrollToSection('process')} className="hover:text-accent-gold cursor-pointer transition-colors text-left">Workflow System</button></li>
              <li><button onClick={() => scrollToSection('journal')} className="hover:text-accent-gold cursor-pointer transition-colors font-bold text-left">Design Journal</button></li>
            </ul>
          </div>
        </div>

        {/* Column 3: Contact & Stylized Map (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <h4 className="font-inter text-[10px] uppercase tracking-[0.25em] font-bold text-text-main mb-2">Connect With Us</h4>
          
          <div className="space-y-3.5 text-xs text-text-main font-semibold">
            <div className="flex items-center gap-3">
              <Mail size={13} className="text-accent-gold shrink-0 stroke-[2]" />
              <a href="mailto:atelier@luxoradesign.com" className="hover:text-accent-gold transition-colors">atelier@luxoradesign.com</a>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={13} className="text-accent-gold shrink-0 stroke-[2]" />
              <a href="tel:+41442345678" className="hover:text-accent-gold transition-colors">+41 44 234 5678</a>
            </div>
            <div className="flex items-start gap-3">
              <MapPin size={13} className="text-accent-gold shrink-0 stroke-[2] mt-0.5" />
              <span className="leading-tight">Sterling Architectural Quarter, 8001 Zürich, Switzerland</span>
            </div>
          </div>

          {/* Elegant Grayscale Map Widget matching travertine sand-cream aesthetics */}
          <div className="mt-2 rounded-2xl overflow-hidden border border-border-line/60 shadow-[0_10px_30px_rgba(0,0,0,0.02)] aspect-[16/9] w-full relative">
            <iframe
              title="Luxora Atelier Zürich Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2701.764438313437!2d8.538183176985794!3d47.37174620377033!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47900bfe7dcdcc7b%3A0xe5a3bb405e3f53bb!2sZ%C3%BCrich!5e0!3m2!1sen!2sch!4v1717200000000!5m2!1sen!2sch"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale sepia-[0.15] contrast-[1.05] brightness-[0.98] invert-[0.03] opacity-90 hover:opacity-100 transition-opacity duration-500"
            />
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-left">
        <p className="text-[10px] text-text-main font-semibold tracking-wide">
          © 2026 LUXORA INTERIORS. All Rights Reserved. Crafted with world-class premium architecture.
        </p>
        <div className="flex gap-6 text-[10px] text-text-main font-semibold tracking-wide">
          <a href="#" className="hover:text-accent-gold">Terms of Use</a>
          <a href="#" className="hover:text-accent-gold">Privacy Policy</a>
          <a href="#" className="hover:text-accent-gold font-bold">Sitemap</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
