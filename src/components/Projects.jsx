import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, ArrowUpRight } from 'lucide-react'

const categories = ['All', 'Luxury Homes', 'Modern Apartments', 'Villas', 'Commercial']

const projectsList = [
  {
    id: 1,
    title: 'The Alabaster Villa',
    category: 'Luxury Homes',
    location: 'Zurich, Switzerland',
    image: '/project_living.png',
    size: '4,200 sq. ft.',
    year: '2025'
  },
  {
    id: 2,
    title: 'Copenhagen Minimalist Kitchen',
    category: 'Modern Apartments',
    location: 'Copenhagen, Denmark',
    image: '/project_kitchen.png',
    size: '1,800 sq. ft.',
    year: '2024'
  },
  {
    id: 3,
    title: 'Monolithic Stone Sanctuary',
    category: 'Villas',
    location: 'Mykonos, Greece',
    image: '/project_villa.png',
    size: '6,500 sq. ft.',
    year: '2025'
  },
  {
    id: 4,
    title: 'Arched Atelier Lounge',
    category: 'Commercial',
    location: 'Milan, Italy',
    image: '/project_commercial.png',
    size: '3,100 sq. ft.',
    year: '2025'
  }
]

function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredProjects = selectedCategory === 'All'
    ? projectsList
    : projectsList.filter(p => p.category === selectedCategory)

  return (
    <section 
      id="projects" 
      className="py-32 md:py-48 bg-primary-bg relative z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header & Filter System */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between text-left mb-20 gap-8">
          <div>
            <span className="text-accent-gold font-medium tracking-[0.25em] text-[11px] uppercase mb-5 block">Bespoke Curation</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-light text-text-main mb-2 leading-tight">Featured Portfolios</h2>
            <p className="text-text-secondary font-light text-sm max-w-md mt-4">Browse our curated selections of private homes, architectural apartments, boutique commercial projects and luxury villas.</p>
          </div>
          
          {/* Category Filter tabs */}
          <div className="flex flex-wrap gap-2 md:gap-3 border-b border-border-line/50 pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`font-inter text-[10px] uppercase tracking-[0.2em] px-4 py-2 transition-all duration-300 cursor-pointer rounded-sm ${
                  selectedCategory === cat 
                    ? 'bg-accent-gold text-primary-bg font-semibold' 
                    : 'text-text-secondary hover:text-text-main bg-transparent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative overflow-hidden rounded-[1.5rem] bg-secondary-bg border border-border-line/35 shadow-[0_15px_40px_rgba(0,0,0,0.02)] cursor-pointer ${
                  idx === 1 || idx === 3 ? 'md:translate-y-8' : ''
                }`}
              >
                {/* Photo Container */}
                <div className="aspect-[4/3] sm:aspect-[16/11] overflow-hidden relative">
                  <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                  
                  {/* Hover Tint Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-between p-8" />
                </div>

                {/* Project Info Block */}
                <div className="p-8 flex flex-col md:flex-row md:items-center justify-between text-left gap-4 bg-primary-bg transition-colors duration-500 group-hover:bg-secondary-bg">
                  <div>
                    <span className="text-accent-gold text-[10px] tracking-widest font-semibold uppercase mb-1 block">{project.category}</span>
                    <h3 className="font-playfair text-xl text-text-main font-light leading-tight mb-2 group-hover:text-accent-gold transition-colors duration-300">{project.title}</h3>
                    <div className="flex items-center gap-2 text-text-secondary text-[11px] font-light">
                      <MapPin size={11} className="stroke-[1.5] text-accent-gold" />
                      <span>{project.location}</span>
                    </div>
                  </div>

                  <div className="flex md:flex-col items-start justify-between border-t md:border-t-0 border-border-line/40 pt-4 md:pt-0 gap-2">
                    <div className="text-[10px] uppercase tracking-wider text-text-secondary">
                      <span className="block font-semibold text-text-main">{project.size}</span>
                      <span>Floor Area</span>
                    </div>
                    <div className="w-8 h-8 rounded-full border border-border-line/60 flex items-center justify-center text-accent-gold self-end group-hover:bg-accent-gold group-hover:text-primary-bg transition-all duration-500">
                      <ArrowUpRight size={14} className="stroke-[1.5]" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="h-16 hidden md:block" /> {/* Extra spacing compensation for translated elements */}
      </div>
    </section>
  )
}

export default Projects
