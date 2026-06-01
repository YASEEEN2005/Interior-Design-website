import React from 'react'
import { motion } from 'framer-motion'

function TrustStats() {
  const stats = [
    { number: '500+', label: 'Projects Completed', delay: 0.1 },
    { number: '15+', label: 'Years Experience', delay: 0.2 },
    { number: '98%', label: 'Client Satisfaction', delay: 0.3 },
    { number: 'Award Winning', label: 'Architecture & Design', delay: 0.4 }
  ]

  return (
    <section 
      id="stats"
      className="py-16 md:py-24 bg-secondary-bg border-y border-border-line/50 relative z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 divide-y lg:divide-y-0 lg:divide-x divide-border-line/70">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: stat.delay }}
              className={`flex flex-col items-center text-center justify-center px-4 ${
                idx > 1 ? 'pt-8 lg:pt-0' : 'pt-0'
              } ${idx % 2 === 1 ? 'border-t-0' : ''}`}
            >
              <span className="font-cormorant font-light text-3xl md:text-5xl text-accent-gold mb-2 block">{stat.number}</span>
              <span className="font-inter text-[10px] tracking-[0.2em] text-text-secondary uppercase">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TrustStats
