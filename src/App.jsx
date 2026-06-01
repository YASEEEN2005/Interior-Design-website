import React, { useState, useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Component Imports
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustStats from './components/TrustStats'
import About from './components/About'
import Services from './components/Services'
import Projects from './components/Projects'
import Process from './components/Process'
import Testimonials from './components/Testimonials'
import Awards from './components/Awards'
import Journal from './components/Journal'
import Contact from './components/Contact'
import Footer from './components/Footer'

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger)

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  
  // Refs for Parallax Images
  const heroImageRef = useRef(null)
  const aboutImageRef = useRef(null)

  // Lenis & GSAP Scroll Parallax Initialization
  useEffect(() => {
    // 1. Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.1,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    // 2. Scroll event for sticky Navbar layout changes
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)

    // 3. GSAP ScrollTrigger Parallaxes
    if (heroImageRef.current) {
      gsap.to(heroImageRef.current, {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: heroImageRef.current.parentElement,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      })
    }

    if (aboutImageRef.current) {
      gsap.to(aboutImageRef.current, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: aboutImageRef.current.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      })
    }

    // 4. Section Observer to highlight active link
    const sections = ['home', 'about', 'services', 'projects', 'process', 'journal', 'contact']
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // Trigger near middle of screen
      threshold: 0
    }

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)
    sections.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => {
      lenis.destroy()
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      // Offset for sticky navbar (approx. 75px)
      const offset = 75
      const bodyRect = document.body.getBoundingClientRect().top
      const elementRect = element.getBoundingClientRect().top
      const elementPosition = elementRect - bodyRect
      const offsetPosition = elementPosition - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <div className="relative min-h-screen bg-primary-bg text-text-main selection:bg-accent-gold selection:text-primary-bg font-inter overflow-hidden">
      {/* Premium subtle SVG grain texture overlay */}
      <div className="grain-overlay" aria-hidden="true"></div>

      {/* 1. Navbar */}
      <Navbar 
        activeSection={activeSection} 
        scrollToSection={scrollToSection} 
        scrolled={scrolled} 
      />

      {/* 2. Hero Section */}
      <Hero 
        heroImageRef={heroImageRef} 
        scrollToSection={scrollToSection} 
      />

      {/* 3. Trust Stats Bar */}
      <TrustStats />

      {/* 4. About Section */}
      <About 
        aboutImageRef={aboutImageRef} 
        scrollToSection={scrollToSection} 
      />

      {/* 5. Services Section */}
      <Services />

      {/* 6. Featured Portfolios */}
      <Projects />

      {/* 7. Process Section */}
      <Process />

      {/* 8. Client Testimonials */}
      <Testimonials />

      {/* 9. Monochrome Awards Grid */}
      <Awards />

      {/* 10. Design Journal */}
      <Journal />

      {/* 11. Custom Consultation brief Form */}
      <Contact />

      {/* 12. Footer with watermark logo background */}
      <Footer scrollToSection={scrollToSection} />
    </div>
  )
}

export default App
