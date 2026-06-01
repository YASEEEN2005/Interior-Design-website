import React from 'react'
import { motion } from 'framer-motion'

const awardsList = [
  'Architectural Digest',
  'Elle Decor',
  'Dezeen Awards',
  'Frame Magazine',
  'Red Dot Winner',
  'IDA Design'
]

function Awards() {
  return (
    <section 
      id="awards" 
      className="py-16 md:py-24 bg-secondary-bg border-y border-border-line/45 relative z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <p className="font-inter text-[9px] uppercase tracking-[0.3em] text-text-secondary text-center mb-12">Luxora Press & Industry Awards Curation</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-center">
          {awardsList.map((logo, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.5 }}
              whileHover={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.08 }}
              className="text-center font-playfair uppercase text-sm md:text-base tracking-[0.2em] font-light text-text-main border-r border-border-line/40 last:border-r-0 h-10 flex items-center justify-center select-none"
            >
              {logo}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Awards
