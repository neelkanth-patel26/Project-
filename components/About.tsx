'use client'

import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="py-12 md:py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-orange-500 text-xs md:text-sm mb-3 md:mb-4 uppercase tracking-wider">Behind the Designs</p>
            <h2 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Shaping Experiences That Make Life Simpler
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4 md:space-y-6"
          >
            <p className="text-white text-lg md:text-xl font-semibold">
              I'm a product designer focused on building clean, intuitive interfaces that solve real-world problems.
            </p>
            <p className="text-white/70 text-base md:text-lg">
              Let's Build Something Meaningful Together
            </p>
            <a href="#contact">
              <button className="bg-orange-600 text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold hover:scale-105 transition flex items-center gap-2 md:gap-3 mt-6 md:mt-8 text-sm md:text-base">
                Get in touch
                <span className="bg-white text-orange-600 w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center text-lg">→</span>
              </button>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
