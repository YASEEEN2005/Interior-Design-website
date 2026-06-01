import React from 'react'
import { motion } from 'framer-motion'
import { Award, Home, Layers, CheckCircle } from 'lucide-react'

function Hero({ heroImageRef, scrollToSection }) {
  return (
    <section 
      id="home"
      className="min-h-screen pt-[100px] md:pt-[120px] pb-24 flex flex-col justify-between relative overflow-hidden"
    >
      {/* Light radial glow background */}
      <div className="absolute inset-0 radial-lighting pointer-events-none" aria-hidden="true" />
      
      {/* Main Grid Content */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10 flex-grow">
        {/* Left Column: Content (5 columns) */}
        <div className="lg:col-span-5 flex flex-col justify-center text-left relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex items-center gap-2 mb-6"
          >
            <span className="w-6 h-[1px] bg-accent-gold" />
            <span className="text-accent-gold font-medium tracking-[0.25em] text-[10px] uppercase block">
              Crafting Spaces. Elevating Lifestyles.
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-[5.2rem] font-playfair font-normal leading-[1.08] tracking-tight text-text-main mb-8"
          >
            Timeless Design.<br />
            <span className="font-playfair font-normal">Beautiful Living.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-text-secondary font-light text-[14px] md:text-[15px] leading-relaxed mb-10 max-w-md"
          >
            We create elegant, functional, and personalized interiors that reflect your style and elevate everyday living.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-wrap gap-4 mb-16"
          >
            <button 
              onClick={() => scrollToSection('projects')}
              className="bg-accent-gold text-primary-bg px-8 py-4 text-[10px] uppercase tracking-[0.2em] font-semibold border border-accent-gold hover:bg-transparent hover:text-accent-gold transition-all duration-500 ease-out cursor-pointer rounded-sm flex items-center gap-2"
            >
              Explore Projects <span className="text-xs">→</span>
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="border border-accent-gold text-accent-gold hover:bg-accent-gold hover:text-primary-bg px-8 py-4 text-[10px] uppercase tracking-[0.2em] font-semibold bg-transparent transition-all duration-500 ease-out cursor-pointer rounded-sm"
            >
              Our Services
            </button>
          </motion.div>

          {/* Below CTA: Award Badge */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="flex items-center gap-4 pt-6 border-t border-border-line/60 max-w-sm"
          >
            <div className="w-12 h-12 rounded-full border border-accent-gold/30 flex items-center justify-center text-accent-gold shrink-0">
              <Award size={22} className="stroke-[1.2]" />
            </div>
            <div className="text-left">
              <p className="font-inter text-[9px] tracking-[0.2em] font-bold text-text-main uppercase">Award Winning</p>
              <p className="font-inter text-[10px] tracking-wide text-text-secondary uppercase">Interior Design Studio</p>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Blended Luxury Image (7 columns) */}
        <div className="lg:col-span-7 relative w-full h-full flex justify-end">
          <motion.div 
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-3xl aspect-[16/10] lg:aspect-[4/3] rounded-[2.5rem] overflow-hidden"
          >
            <img 
              ref={heroImageRef}
              src="/hero-section.png" 
              alt="Luxury modern villa interior with floating staircase, natural sunlight, wood paneling, marble details, and sand-toned seating" 
              className="w-full h-full object-cover object-top"
              loading="eager"
            />
            
            {/* Seamless gradient mask to merge left side of image into the primary background color */}
            <div className="absolute inset-y-0 left-0 w-[45%] bg-gradient-to-r from-primary-bg via-primary-bg/75 to-transparent pointer-events-none z-10" />
            
            {/* Soft gradient mask for bottom to blend with stats card area */}
            <div className="absolute inset-x-0 bottom-0 h-[25%] bg-gradient-to-t from-primary-bg via-primary-bg/20 to-transparent pointer-events-none z-10" />
            
            {/* Ambient vignette shadow on image */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent pointer-events-none" />
          </motion.div>
        </div>
      </div>

      {/* Floating Bottom Highlights Stats Card (as shown in the user's mockup image) */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full mt-8 relative z-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white border border-border-line/45 rounded-3xl p-6 md:p-8 shadow-[0_20px_50px_rgba(184,146,94,0.06)] grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-border-line/40"
        >
          {/* Item 1 */}
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-full border border-accent-gold/20 flex items-center justify-center text-accent-gold shrink-0 bg-primary-bg">
              <Home size={18} className="stroke-[1.2]" />
            </div>
            <div>
              <h4 className="font-inter text-xs font-semibold uppercase tracking-wider text-text-main">Bespoke Design</h4>
              <p className="text-[11px] text-text-secondary font-light mt-0.5">Tailored interiors that reflect your unique style.</p>
            </div>
          </div>
          
          {/* Item 2 */}
          <div className="flex items-center gap-4 text-left pt-6 md:pt-0 md:pl-8">
            <div className="w-12 h-12 rounded-full border border-accent-gold/20 flex items-center justify-center text-accent-gold shrink-0 bg-primary-bg">
              <Layers size={18} className="stroke-[1.2]" />
            </div>
            <div>
              <h4 className="font-inter text-xs font-semibold uppercase tracking-wider text-text-main">Premium Materials</h4>
              <p className="text-[11px] text-text-secondary font-light mt-0.5">We use the finest materials for lasting beauty.</p>
            </div>
          </div>
          
          {/* Item 3 */}
          <div className="flex items-center gap-4 text-left pt-6 md:pt-0 md:pl-8">
            <div className="w-12 h-12 rounded-full border border-accent-gold/20 flex items-center justify-center text-accent-gold shrink-0 bg-primary-bg">
              <CheckCircle size={18} className="stroke-[1.2]" />
            </div>
            <div>
              <h4 className="font-inter text-xs font-semibold uppercase tracking-wider text-text-main">End-to-End Service</h4>
              <p className="text-[11px] text-text-secondary font-light mt-0.5">From concept to completion, we handle it all.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
