import React from 'react'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

const journalArticles = [
  {
    id: 1,
    title: 'The Art of Natural Light: Designing for Well-being',
    category: 'Design Philosophy',
    date: 'June 2026',
    image: '/project_living.png',
    readTime: '6 min read',
    excerpt: 'An in-depth exploration into how modern architecture harnesses changing daylight patterns to create deeply tranquil, meditative living zones.'
  },
  {
    id: 2,
    title: 'Selecting Travertine & Stained Oak: Pairing Noble Materials',
    category: 'Material Curation',
    date: 'May 2026',
    image: '/project_kitchen.png',
    readTime: '4 min read',
    excerpt: 'A study on balancing the cold, monolithic weight of porous travertine stone with the rich, textured warmth of dark European oak.'
  },
  {
    id: 3,
    title: 'Sizing Space: The Art of Generous Minimalism',
    category: 'Interior Architecture',
    date: 'April 2026',
    image: '/project_villa.png',
    readTime: '5 min read',
    excerpt: 'Why luxury design relies on leaving spaces open rather than filling them. Unlocking the emotional resonance of empty volumes.'
  }
]

function Journal() {
  return (
    <section 
      id="journal" 
      className="py-32 md:py-48 bg-primary-bg relative z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between text-left mb-20 gap-6">
          <div>
            <span className="text-accent-gold font-medium tracking-[0.25em] text-[11px] uppercase mb-5 block">Editorial Space</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-light text-text-main leading-tight">The Design Journal</h2>
          </div>
          <p className="text-text-secondary font-light text-[14px] max-w-sm">A digital notebook on spatial transitions, sustainable noble material curations, and minimalist architectural philosophy.</p>
        </div>

        {/* Grid Layout (Magazine Style) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Large Featured Article (7 columns) */}
          <motion.article 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-7 flex flex-col text-left group cursor-pointer"
          >
            <div className="aspect-[16/10] overflow-hidden rounded-[1.2rem] border border-border-line/40 shadow-sm mb-6">
              <img 
                src={journalArticles[0].image} 
                alt={journalArticles[0].title}
                className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
            <div className="flex items-center gap-4 text-[10px] tracking-widest uppercase font-semibold text-accent-gold mb-3">
              <span>{journalArticles[0].category}</span>
              <span className="w-1.5 h-1.5 bg-border-line rounded-full" />
              <span className="text-text-secondary">{journalArticles[0].readTime}</span>
            </div>
            <h3 className="font-playfair text-2xl md:text-3xl text-text-main font-light leading-snug mb-4 group-hover:text-accent-gold transition-colors duration-300">
              {journalArticles[0].title}
            </h3>
            <p className="text-text-secondary font-light text-sm leading-relaxed mb-6">
              {journalArticles[0].excerpt}
            </p>
            <span className="font-inter text-[10px] uppercase tracking-widest font-semibold text-text-main flex items-center gap-2 group-hover:text-accent-gold transition-colors duration-300">
              Read Article <ChevronRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </motion.article>

          {/* Right: Grids of 2 secondary articles (5 columns) */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            {journalArticles.slice(1).map((article, idx) => (
              <motion.article 
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
                className="grid grid-cols-1 sm:grid-cols-12 gap-6 text-left group cursor-pointer border-b border-border-line/45 pb-8 last:border-b-0"
              >
                <div className="sm:col-span-5 aspect-[4/3] sm:aspect-square rounded-lg overflow-hidden border border-border-line/30">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="sm:col-span-7 flex flex-col justify-center">
                  <div className="flex items-center gap-3 text-[9px] tracking-wider uppercase font-semibold text-accent-gold mb-2">
                    <span>{article.category}</span>
                    <span className="w-1.5 h-1.5 bg-border-line rounded-full" />
                    <span className="text-text-secondary">{article.readTime}</span>
                  </div>
                  <h4 className="font-playfair text-lg text-text-main font-light leading-snug mb-3 group-hover:text-accent-gold transition-colors duration-300">
                    {article.title}
                  </h4>
                  <span className="font-inter text-[9px] uppercase tracking-wider font-semibold text-text-main flex items-center gap-1.5 group-hover:text-accent-gold transition-colors duration-300">
                    Read Article <ChevronRight size={11} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Journal
