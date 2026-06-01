import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Sparkles } from 'lucide-react'

function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [consultationForm, setConsultationForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Residential Interior Design',
    message: ''
  })

  const handleConsultationSubmit = (e) => {
    e.preventDefault()
    if (consultationForm.name && consultationForm.email) {
      setFormSubmitted(true)
      setTimeout(() => {
        setConsultationForm({
          name: '',
          email: '',
          phone: '',
          service: 'Residential Interior Design',
          message: ''
        })
      }, 5000)
    }
  }

  return (
    <section 
      id="contact" 
      className="py-32 md:py-48 bg-secondary-bg relative z-10"
    >
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <div className="max-w-2xl mx-auto mb-16">
          <span className="text-accent-gold font-medium tracking-[0.25em] text-[11px] uppercase mb-5 block">Collaborate With Us</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-light text-text-main mb-6 leading-tight">
            Let's Create Something Extraordinary
          </h2>
          <p className="text-text-secondary font-light text-[15px]">
            Complete our minimal architectural briefing form below. Our principal design consultant will review your spatial opportunities and schedule an elite digital design call.
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-primary-bg rounded-2xl border border-border-line/45 p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.02)] text-left relative overflow-hidden">
          {formSubmitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-16 text-center flex flex-col items-center"
            >
              <div className="w-16 h-16 rounded-full bg-accent-gold/10 text-accent-gold flex items-center justify-center mb-6">
                <Sparkles size={28} className="stroke-[1.2]" />
              </div>
              <h3 className="font-playfair text-2xl font-light text-text-main mb-3">Consultation Request Confirmed</h3>
              <p className="text-text-secondary font-light text-sm max-w-sm leading-relaxed mb-6">
                We have received your custom space configuration profile. Our studio partner will contact you directly within 24 business hours to finalize call scheduling.
              </p>
              <span className="text-[10px] tracking-widest text-accent-gold font-semibold uppercase">Luxora Atelier Portfolio</span>
            </motion.div>
          ) : (
            <form onSubmit={handleConsultationSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-[10px] uppercase tracking-[0.2em] font-semibold text-text-secondary mb-2">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    required
                    value={consultationForm.name}
                    onChange={(e) => setConsultationForm({...consultationForm, name: e.target.value})}
                    placeholder="e.g. Elizabeth Sterling"
                    className="w-full bg-secondary-bg border border-border-line/50 rounded-md px-4 py-3.5 text-xs text-text-main placeholder:text-text-secondary/50 focus:outline-none focus:border-accent-gold transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-[10px] uppercase tracking-[0.2em] font-semibold text-text-secondary mb-2">Digital Mail Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    required
                    value={consultationForm.email}
                    onChange={(e) => setConsultationForm({...consultationForm, email: e.target.value})}
                    placeholder="e.g. elizabeth@sterlingholdings.com"
                    className="w-full bg-secondary-bg border border-border-line/50 rounded-md px-4 py-3.5 text-xs text-text-main placeholder:text-text-secondary/50 focus:outline-none focus:border-accent-gold transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-[10px] uppercase tracking-[0.2em] font-semibold text-text-secondary mb-2">Contact Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    value={consultationForm.phone}
                    onChange={(e) => setConsultationForm({...consultationForm, phone: e.target.value})}
                    placeholder="e.g. +41 44 234 5678"
                    className="w-full bg-secondary-bg border border-border-line/50 rounded-md px-4 py-3.5 text-xs text-text-main placeholder:text-text-secondary/50 focus:outline-none focus:border-accent-gold transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="service" className="block text-[10px] uppercase tracking-[0.2em] font-semibold text-text-secondary mb-2">Required Discipline</label>
                  <select 
                    id="service"
                    value={consultationForm.service}
                    onChange={(e) => setConsultationForm({...consultationForm, service: e.target.value})}
                    className="w-full bg-secondary-bg border border-border-line/50 rounded-md px-4 py-3.5 text-xs text-text-main focus:outline-none focus:border-accent-gold transition-colors cursor-pointer"
                  >
                    <option value="Residential Interior Design">Residential Interior Design</option>
                    <option value="Commercial Spaces">Commercial Spaces</option>
                    <option value="Luxury Villas">Luxury Villas</option>
                    <option value="Space Planning">Space Planning</option>
                    <option value="Custom Furniture">Custom Furniture</option>
                    <option value="Renovation Consulting">Renovation Consulting</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-[10px] uppercase tracking-[0.2em] font-semibold text-text-secondary mb-2">Spatial Concept Brief</label>
                <textarea 
                  id="message" 
                  rows={4}
                  value={consultationForm.message}
                  onChange={(e) => setConsultationForm({...consultationForm, message: e.target.value})}
                  placeholder="Briefly describe your project location, scope, architectural style preference, or material ambitions..."
                  className="w-full bg-secondary-bg border border-border-line/50 rounded-md px-4 py-3.5 text-xs text-text-main placeholder:text-text-secondary/50 focus:outline-none focus:border-accent-gold transition-colors resize-none"
                />
              </div>

              <div className="pt-2">
                <button 
                  type="submit"
                  className="w-full bg-accent-gold text-primary-bg py-4 text-[10px] uppercase tracking-[0.25em] font-semibold border border-accent-gold hover:bg-transparent hover:text-accent-gold transition-all duration-500 ease-out cursor-pointer rounded-sm flex items-center justify-center gap-2"
                >
                  <Calendar size={13} className="stroke-[1.5]" />
                  Book Design Consultation
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default Contact
