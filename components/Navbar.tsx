'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [isInHero, setIsInHero] = useState(true)

  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.getElementById('home')
      if (heroSection) {
        const heroBottom = heroSection.offsetHeight
        setIsInHero(window.scrollY < heroBottom - 100)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-3 md:top-6 left-0 right-0 z-50 px-3 md:px-4"
    >
      <motion.div 
        className="max-w-6xl mx-auto backdrop-blur-xl border rounded-full px-4 md:px-8 py-3 md:py-4 flex items-center justify-between shadow-xl"
        animate={{
          backgroundColor: isInHero ? 'rgba(0, 0, 0, 0.7)' : 'rgba(0, 0, 0, 0.5)',
          borderColor: isInHero ? 'rgba(255, 255, 255, 0.3)' : 'rgba(255, 255, 255, 0.2)'
        }}
        transition={{ duration: 0.3 }}
      >
        <motion.div 
          className="text-white font-bold text-sm md:text-xl"
          whileHover={{ scale: 1.05 }}
        >
          @the.off.screen
        </motion.div>
        <div className="hidden md:flex items-center gap-8 text-white font-medium">
          {['Home', 'About', 'Projects'].map((item) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              whileHover={{ scale: 1.05, color: '#f97316' }}
              className="transition hover:text-orange-300"
            >
              {item}
            </motion.a>
          ))}
        </div>
        <motion.a href="#contact" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <motion.button 
            animate={{
              backgroundColor: '#ea580c',
              color: '#ffffff'
            }}
            transition={{ duration: 0.3 }}
            className="px-4 md:px-6 py-2 rounded-full font-semibold flex items-center gap-1 md:gap-2 text-sm md:text-base"
          >
            <span className="hidden sm:inline">Get in touch</span>
            <span className="sm:hidden">Contact</span>
            <motion.span 
              animate={{
                backgroundColor: '#ffffff',
                color: '#ea580c'
              }}
              transition={{ duration: 0.3 }}
              className="w-6 h-6 rounded-full flex items-center justify-center"
            >
              →
            </motion.span>
          </motion.button>
        </motion.a>
      </motion.div>
    </motion.nav>
  )
}
