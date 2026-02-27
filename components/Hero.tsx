'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-24 md:pt-20 pb-16 md:pb-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 rounded-b-[2rem] md:rounded-b-[4rem]" />
      
      <motion.div
        className="absolute w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
          left: mousePosition.x - 192,
          top: mousePosition.y - 192
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 200 }}
      />
      
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-white/80 text-sm md:text-base mb-3 md:mb-4 tracking-wide"
            >
              Hey, I'm a
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.9] mb-8 md:mb-12"
            >
              <motion.span
                whileHover={{ scale: 1.05, x: 10 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="inline-block cursor-pointer"
              >
                Dhruv
              </motion.span>
              <br />
              <motion.span
                whileHover={{ scale: 1.05, x: 10 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="inline-block cursor-pointer"
              >
                Nayak
              </motion.span>
            </motion.h1>
            
            <div className="grid grid-cols-2 gap-4 md:gap-x-8 md:gap-y-6">
              {[
                { num: '01', title: 'Brand Strategy' },
                { num: '02', title: 'Brand Identity Design' },
                { num: '03', title: 'Packaging Design' },
                { num: '04', title: 'Creative Direction' }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-white"
                >
                  <motion.div 
                    className="text-xs opacity-50 mb-1 md:mb-2"
                  >
                    # {item.num}
                  </motion.div>
                  <p className="font-medium text-xs md:text-sm leading-tight">{item.title}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center md:justify-end mt-12 md:mt-0"
          >
            <div className="aspect-[3/4] w-full sm:w-4/5 max-w-md rounded-2xl md:rounded-3xl overflow-hidden relative">
              <img 
                src="/WhatsApp Image 2026-02-25 at 11.11.57 AM.jpeg"
                alt="Portrait"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute bottom-4 md:bottom-8 left-4 md:left-8 right-4 md:right-8"
              >
                <h2 className="text-white text-xl md:text-2xl lg:text-3xl font-bold mb-2 md:mb-3">
                  Great design should feel invisible.
                </h2>
                <p className="text-white/90 text-sm md:text-base mb-4 md:mb-6">
                  From logo to language, I build brands that connect and convert.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['AI/ML', 'React', 'Cybersecurity', 'UI/UX'].map((skill, i) => (
                    <motion.span
                      key={i}
                      whileTap={{ scale: 0.95 }}
                      className="bg-black/40 backdrop-blur-sm px-2 md:px-3 py-1 rounded-full text-white text-xs font-medium"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-20 hidden md:block"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="cursor-pointer"
        >
          <svg width="30" height="50" viewBox="0 0 30 50" fill="none">
            <rect x="1" y="1" width="28" height="48" rx="14" stroke="white" strokeWidth="2" opacity="0.5" />
            <motion.circle
              cx="15"
              cy="12"
              r="4"
              fill="white"
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  )
}
