'use client'

import { motion } from 'framer-motion'

export default function Brands() {
  const brands = ['Supa Blox', 'Hype Blox', 'Frame Blox', 'Ultra Blox']

  return (
    <section className="py-12 md:py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 md:mb-12"
        >
          <p className="text-orange-500 text-xs md:text-sm mb-2 md:mb-3 uppercase tracking-wider">Partnerships</p>
          <h2 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">Trusted Brands I've Helped Shape</h2>
        </motion.div>
        
        <div className="flex flex-wrap items-center gap-6 md:gap-8 lg:gap-12">
          {brands.map((brand, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 md:gap-3 group"
            >
              <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-orange-600" />
              <span className="text-white/60 text-base md:text-lg lg:text-xl font-semibold group-hover:text-white transition-colors">{brand}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
