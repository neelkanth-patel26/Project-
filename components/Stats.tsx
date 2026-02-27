'use client'

import { motion } from 'framer-motion'

export default function Stats() {
  return (
    <section className="py-12 md:py-20 px-4 relative overflow-hidden">
      <motion.svg
        className="absolute top-0 right-0 w-64 h-64 opacity-5"
        viewBox="0 0 200 200"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        <circle cx="100" cy="100" r="80" stroke="#ea580c" strokeWidth="2" fill="none" />
        <circle cx="100" cy="100" r="60" stroke="#ea580c" strokeWidth="2" fill="none" />
        <circle cx="100" cy="100" r="40" stroke="#ea580c" strokeWidth="2" fill="none" />
      </motion.svg>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {[
            { num: '50+', label: 'Projects Completed', desc: 'Delivered with excellence' },
            { num: '30+', label: 'Happy Clients', desc: 'Worldwide satisfaction' },
            { num: '5+', label: 'Years Experience', desc: 'In creative design' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              whileTap={{ scale: 0.98 }}
              className="bg-orange-600 rounded-2xl md:rounded-3xl p-6 md:p-8 text-center">
              <motion.h3 
                className="text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-2"
                initial={{ scale: 0.5 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 + 0.3, type: 'spring' }}
              >
                {item.num}
              </motion.h3>
              <p className="text-white text-lg md:text-xl font-semibold mb-1">{item.label}</p>
              <p className="text-white/70 text-xs md:text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
