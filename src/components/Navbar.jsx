import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

function Navbar({ activeSection, scrollToSection, scrolled }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleNavClick = (id) => {
    setMobileMenuOpen(false)
    scrollToSection(id)
  }

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Projects', id: 'projects' },
    { label: 'Process', id: 'process' },
    { label: 'Journal', id: 'journal' },
    { label: 'Contact', id: 'contact' }
  ]

  return (
    <>
      <header 
        className={`fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-out flex items-center justify-between px-8 ${
          scrolled 
            ? 'top-4 w-[calc(100%-2rem)] max-w-7xl h-[70px] bg-primary-bg/90 backdrop-blur-md border border-border-line/45 rounded-full shadow-[0_12px_35px_rgba(0,0,0,0.03)]' 
            : 'top-6 w-[calc(100%-3rem)] max-w-[1600px] h-[80px] bg-primary-bg/40 backdrop-blur-sm border border-border-line/20 rounded-full'
        }`}
      >
        {/* Left: Custom Luxury Monogram Logo */}
        <div 
          onClick={() => handleNavClick('home')} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 border border-accent-gold flex items-center justify-center rounded-full transition-colors duration-500 group-hover:bg-accent-gold">
            <span className="font-cormorant font-light text-xl text-accent-gold transition-colors duration-500 group-hover:text-primary-bg">L</span>
          </div>
          <div className="flex flex-col">
            <span className="font-playfair text-base uppercase tracking-[0.2em] font-light leading-none group-hover:text-accent-gold transition-colors duration-300">Luxora</span>
            <span className="font-inter text-[8px] uppercase tracking-[0.35em] text-text-secondary mt-0.5">Interiors</span>
          </div>
        </div>

        {/* Center: Desktop Links */}
        <nav className="hidden lg:flex items-center gap-10">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`font-inter text-[11px] uppercase tracking-[0.25em] transition-all duration-300 cursor-pointer py-2 hover-gold-underline relative ${
                activeSection === item.id 
                  ? 'text-accent-gold font-medium' 
                  : 'text-text-secondary hover:text-text-main'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div 
                  layoutId="activeDot"
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-accent-gold rounded-full"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Right: Premium CTA Button */}
        <div className="hidden lg:block">
          <button 
            onClick={() => handleNavClick('contact')}
            className="btn-premium border border-accent-gold text-accent-gold px-7 py-3 text-[10px] uppercase tracking-[0.25em] font-semibold bg-transparent z-10 cursor-pointer rounded-full"
          >
            Book Consultation
          </button>
        </div>

        {/* Mobile Navigation Trigger */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-text-main p-1.5 focus:outline-none z-50 cursor-pointer"
          aria-label="Toggle mobile menu"
        >
          {mobileMenuOpen ? <X size={22} className="stroke-[1.5]" /> : <Menu size={22} className="stroke-[1.5]" />}
        </button>
      </header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 left-0 w-full h-screen bg-primary-bg z-40 flex flex-col justify-between px-6 pt-28 pb-12 overflow-y-auto"
          >
            <div className="flex flex-col gap-6 text-left mt-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`font-cormorant text-4xl font-light text-left tracking-wide cursor-pointer py-1 ${
                    activeSection === item.id 
                      ? 'text-accent-gold pl-2 border-l border-accent-gold' 
                      : 'text-text-main'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-6 border-t border-border-line/60 pt-8 mt-12">
              <button 
                onClick={() => handleNavClick('contact')}
                className="w-full bg-accent-gold text-primary-bg text-center py-4 text-xs uppercase tracking-[0.25em] font-semibold border border-accent-gold rounded-sm cursor-pointer"
              >
                Book Consultation
              </button>
              
              <div className="flex justify-between items-center text-text-secondary text-[11px] tracking-wider">
                <span>© 2026 LUXORA STUDIO</span>
                <div className="flex gap-4">
                  <a href="#" className="hover:text-accent-gold">IG</a>
                  <a href="#" className="hover:text-accent-gold">PIN</a>
                  <a href="#" className="hover:text-accent-gold">FB</a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
