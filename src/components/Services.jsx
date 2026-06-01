import React from 'react'
import { motion } from 'framer-motion'
import { Home, Briefcase, Compass, Layers, PenTool, Award } from 'lucide-react'

const servicesList = [
  {
    id: '01',
    title: 'Residential Interior Design',
    icon: Home,
    description: 'Bespoke living environments tailored to individual lifestyles, blending functionality with premium modern European aesthetics.',
    details: ['Bespoke spatial layouts', 'Custom material pairing', 'Lighting architecture design']
  },
  {
    id: '02',
    title: 'Commercial Spaces',
    icon: Briefcase,
    description: 'Immersive corporate, retail, and hospitality environments designed to elevate brand identity and spatial wellness.',
    details: ['Brand narrative spaces', 'Premium luxury showrooms', 'Acoustic & spatial ergonomics']
  },
  {
    id: '03',
    title: 'Luxury Villas',
    icon: Compass,
    description: 'Comprehensive interior architecture and curations for grand estates, integrating outdoor vistas with indoor sanctuary.',
    details: ['Monolithic scale design', 'Indoor-outdoor synergy', 'Bespoke marble & wood curations']
  },
  {
    id: '04',
    title: 'Space Planning',
    icon: Layers,
    description: 'Rigorous CAD and zoning analysis to maximize architectural flow, ergonomic pathways, and functional elegance.',
    details: ['Custom structural mapping', 'Circulation optimization', 'Sightline & volume mapping']
  },
  {
    id: '05',
    title: 'Custom Furniture',
    icon: PenTool,
    description: 'Unique custom furnishings, cabinetry, and joinery handcrafted from noble metals, stones, and high-end timber.',
    details: ['Bespoke upholstery curation', 'Precision joinery design', 'Noble materials selection']
  },
  {
    id: '06',
    title: 'Renovation Consulting',
    icon: Award,
    description: 'Strategic direction, heritage preservation guidance, and material curation for architectural updates.',
    details: ['Historical integration', 'Structural revitalization', 'Bespoke finish upgrades']
  }
]

function Services() {
  return (
    <section 
      id="services" 
      className="py-32 md:py-48 bg-secondary-bg relative z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col text-left mb-20 max-w-2xl">
          <span className="text-accent-gold font-medium tracking-[0.25em] text-[11px] uppercase mb-5 block">Our Expertise</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-light text-text-main mb-6 leading-tight">
            Bespoke Design Disciplines
          </h2>
          <p className="text-text-secondary font-light text-[15px] md:text-base leading-relaxed">
            We provide end-to-end luxury architectural styling services, translating conceptual philosophy into precise blueprints, noble material selection, and styling execution.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service, idx) => {
            const IconComp = service.icon
            return (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.1 }}
                className="group bg-primary-bg border border-border-line/45 rounded-xl p-10 hover:shadow-[0_20px_45px_rgba(0,0,0,0.03)] hover:-translate-y-2 transition-all duration-500 ease-out flex flex-col justify-between text-left"
              >
                <div>
                  {/* Header: Number & Icon */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-cormorant text-2xl font-light text-border-line group-hover:text-accent-gold/40 transition-colors duration-300">{service.id}</span>
                    <div className="w-12 h-12 rounded-full border border-border-line/60 flex items-center justify-center text-text-secondary group-hover:text-accent-gold group-hover:border-accent-gold transition-all duration-500">
                      <IconComp size={18} className="stroke-[1.2]" />
                    </div>
                  </div>

                  <h3 className="font-playfair text-xl text-text-main font-light mb-4 group-hover:text-accent-gold transition-colors duration-300">{service.title}</h3>
                  <p className="text-text-secondary font-light text-[13.5px] leading-relaxed mb-6">{service.description}</p>
                </div>

                {/* Bullet points */}
                <div className="border-t border-border-line/30 pt-6">
                  <ul className="space-y-2">
                    {service.details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex items-center gap-2.5 text-[11px] text-text-secondary font-light tracking-wide">
                        <span className="w-1 h-1 bg-accent-gold rounded-full" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services
