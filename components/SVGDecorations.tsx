'use client'

import { motion } from 'framer-motion'

export default function SVGDecorations() {
  return (
    <>
      {/* Floating circles */}
      <motion.svg
        className="absolute top-20 right-10 w-20 h-20 opacity-20"
        viewBox="0 0 100 100"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      >
        <circle cx="50" cy="50" r="40" stroke="#ea580c" strokeWidth="2" fill="none" />
        <circle cx="50" cy="50" r="30" stroke="#ea580c" strokeWidth="2" fill="none" />
      </motion.svg>

      {/* Animated lines */}
      <motion.svg
        className="absolute bottom-40 left-10 w-32 h-32 opacity-10"
        viewBox="0 0 100 100"
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
      >
        <line x1="10" y1="10" x2="90" y2="90" stroke="#ea580c" strokeWidth="2" />
        <line x1="90" y1="10" x2="10" y2="90" stroke="#ea580c" strokeWidth="2" />
      </motion.svg>

      {/* Pulsing dots */}
      {[...Array(5)].map((_, i) => (
        <motion.svg
          key={i}
          className="absolute w-4 h-4"
          style={{
            left: `${20 + i * 15}%`,
            top: `${30 + i * 10}%`
          }}
          viewBox="0 0 10 10"
          animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
        >
          <circle cx="5" cy="5" r="4" fill="#ea580c" />
        </motion.svg>
      ))}
    </>
  )
}
