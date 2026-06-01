import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

function About({ aboutImageRef, scrollToSection }) {
  return (
    <section 
      id="about" 
      className="py-32 md:py-48 bg-primary-bg relative z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          {/* Left composition: Premium curated image of architecture desk */}
          <div className="lg:col-span-5 relative">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="relative overflow-hidden rounded-[1.2rem] aspect-[4/5] shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-border-line/40"
            >
              <img 
                ref={aboutImageRef}
                src="/about_studio.png" 
                alt="Architectural studio material swatches including wood blocks, travertine marble, blueprints and natural lighting" 
                className="w-full h-full object-cover scale-[1.08]"
                loading="lazy"
              />
            </motion.div>
            {/* Floating micro-badge */}
            <div className="absolute -bottom-6 -right-6 hidden md:block w-36 h-36 bg-secondary-bg border border-border-line rounded-full flex flex-col justify-center items-center shadow-lg text-center p-3">
              <span className="text-accent-gold font-cormorant text-xs font-semibold uppercase tracking-wider block">Est. 2011</span>
              <span className="text-[9px] uppercase tracking-widest text-text-secondary mt-1 block">Timeless Aesthetics</span>
            </div>
          </div>

          {/* Right content: Luxury editorial columns */}
          <div className="lg:col-span-7 flex flex-col text-left">
            <motion.span 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-accent-gold font-medium tracking-[0.25em] text-[11px] uppercase mb-5 block"
            >
              The Atelier
            </motion.span>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-playfair font-light text-text-main mb-8 leading-tight"
            >
              Designing Spaces That<br />
              <span className="italic font-light">Tell Your Personal Story</span>
            </motion.h2>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6 text-text-secondary font-light text-[15px] leading-relaxed max-w-xl"
            >
              <p>
                At Luxora, we believe that premium architecture is not just built; it is curated. Rooted in the rich traditions of modern European design, our focus centers on creating quiet luxury: environments with generous whitespace, delicate material tactile transitions, and a seamless relationship with shifting natural daylight.
              </p>
              <p>
                Every commission represents a highly collaborative journey with our principal architects. We source raw materials directly from historical quarries in Italy and local timber craftsmen in Scandinavia, ensuring your custom residence stands as a unique testament to elevated spatial sculpture.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-10"
            >
              <button 
                onClick={() => scrollToSection('process')}
                className="font-inter text-[10px] uppercase tracking-[0.25em] font-semibold text-text-main flex items-center gap-3 cursor-pointer hover:text-accent-gold transition-colors duration-300 group py-1 border-b border-border-line hover:border-accent-gold"
              >
                Explore Our Process 
                <ArrowRight size={13} className="group-hover:translate-x-1.5 transition-transform duration-300 stroke-[1.5]" />
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
