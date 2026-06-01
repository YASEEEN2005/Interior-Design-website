import React from 'react'
import { motion } from 'framer-motion'

const processSteps = [
  {
    step: '01',
    title: 'Discovery',
    subtitle: 'Understanding Aspirations',
    description: 'We listen to your goals, analyze spatial opportunities, and define the functional, light, and stylistic essence of your custom design brief.'
  },
  {
    step: '02',
    title: 'Concept Design',
    subtitle: 'The Architectural Sketch',
    description: 'Developing cohesive mood boards, color theories, hand sketches, and structural zoning directions that define the artistic foundation.'
  },
  {
    step: '03',
    title: 'Visualization',
    subtitle: 'Photorealistic Curation',
    description: 'CRAFTING immersive 3D digital renderings allowing you to experience light flow, material transitions, and furniture scale before work begins.'
  },
  {
    step: '04',
    title: 'Execution',
    subtitle: 'Bespoke Craftsmanship',
    description: 'Managing precise site coordination, technical blue-printing, custom procurement, and collaborating with award-winning artisans.'
  },
  {
    step: '05',
    title: 'Final Styling',
    subtitle: 'The Editorial Reveal',
    description: 'Strategic placement of bespoke furniture, art curation, custom lighting adjustments, and styling of texturized home decor.'
  }
]

function Process() {
  return (
    <section 
      id="process" 
      className="py-32 md:py-48 bg-secondary-bg relative z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col text-left mb-24 max-w-2xl">
          <span className="text-accent-gold font-medium tracking-[0.25em] text-[11px] uppercase mb-5 block">Work Method</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-light text-text-main mb-6 leading-tight">
            A Journey of Meticulous Curation
          </h2>
          <p className="text-text-secondary font-light text-[15px]">
            Every architectural interior is structured through a precise five-step collaborative workflow, preserving design integrity and visual alignment from initial sketch to final dresser alignment.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute top-[35px] left-8 lg:left-0 lg:left-1/2 lg:-translate-x-1/2 w-[1px] lg:w-full h-[calc(100%-80px)] lg:h-[1px] bg-border-line/60 z-0 pointer-events-none" />

          <div className="space-y-12 lg:space-y-0 lg:grid lg:grid-cols-5 lg:gap-8 relative z-10">
            {processSteps.map((item, idx) => (
              <motion.div 
                key={item.step}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.15 }}
                className="flex flex-col lg:items-center text-left lg:text-center relative pl-16 lg:pl-0"
              >
                {/* Step Bubble Indicator */}
                <div className="absolute left-2 lg:static w-12 h-12 rounded-full bg-primary-bg border border-accent-gold flex items-center justify-center z-10 shadow-sm mb-6 lg:mx-auto">
                  <span className="font-cormorant font-light text-accent-gold text-lg">{item.step}</span>
                </div>

                <h3 className="font-playfair text-xl text-text-main font-light mb-1">{item.title}</h3>
                <span className="font-inter text-[10px] tracking-wider font-semibold uppercase text-accent-gold mb-3">{item.subtitle}</span>
                <p className="text-text-secondary font-light text-[13px] leading-relaxed max-w-sm lg:px-2">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Process
