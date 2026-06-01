import React from 'react'
import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'

const testimonialsList = [
  {
    quote: "Luxora transformed our penthouse into a serene architectural sanctuary. Their meticulous attention to material transitions and daylight integration is unparalleled in modern design.",
    author: "Alexandra & Marcus Vance",
    project: "The Alabaster Villa Client",
    avatar: "AV"
  },
  {
    quote: "Working with Luxora was an editorial masterclass. They captured our brand's luxury identity and translated it into a physical journey that leaves every visitor breathless.",
    author: "Constantin Sterling",
    project: "Atelier Lounge Director",
    avatar: "CS"
  },
  {
    quote: "Their clean, minimal aesthetic does not feel cold—it feels incredibly warm, textured, and custom. The custom marble floating vanity is an absolute masterpiece.",
    author: "Evelyn Laurent",
    project: "Copenhagen Apartment Owner",
    avatar: "EL"
  }
]

function Testimonials() {
  return (
    <section 
      id="testimonials" 
      className="py-32 md:py-48 bg-primary-bg relative z-10"
    >
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <span className="text-accent-gold font-medium tracking-[0.25em] text-[11px] uppercase mb-5 block">Client Dialogues</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-light text-text-main leading-tight">Spatial Testimonials</h2>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsList.map((t, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="bg-secondary-bg border border-border-line/30 rounded-2xl p-8 md:p-10 flex flex-col justify-between text-left shadow-[0_15px_35px_rgba(0,0,0,0.01)] hover:shadow-md transition-shadow duration-500"
            >
              <div>
                <Quote size={28} className="text-accent-gold/30 stroke-[1.2] mb-6" />
                <p className="font-cormorant italic text-[16px] md:text-[18px] text-text-main leading-relaxed mb-8">
                  "{t.quote}"
                </p>
              </div>

              <div className="flex items-center gap-4 pt-6 border-t border-border-line/40">
                <div className="w-10 h-10 rounded-full bg-accent-gold/10 border border-accent-gold/25 flex items-center justify-center text-accent-gold font-inter text-xs font-semibold">
                  {t.avatar}
                </div>
                <div>
                  <h4 className="font-inter text-xs font-semibold uppercase tracking-wider text-text-main">{t.author}</h4>
                  <span className="font-cormorant italic text-xs text-text-secondary">{t.project}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
