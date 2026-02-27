'use client'

import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'

export default function Testimonials() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-orange-500 text-sm mb-4 uppercase tracking-wider">Testimonials</p>
          <h2 className="text-white text-5xl md:text-6xl font-bold">What Clients Say</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: 'Sarah Johnson', role: 'CEO, TechStart', text: 'Dhruv transformed our brand identity completely. His creative vision and attention to detail are unmatched.' },
            { name: 'Michael Chen', role: 'Founder, DesignCo', text: 'Working with Dhruv was a game-changer. He delivered beyond expectations and on time.' },
            { name: 'Emily Davis', role: 'Marketing Director', text: 'Exceptional work! Dhruv\'s designs helped us increase engagement by 300%. Highly recommend!' }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 cursor-pointer group"
            >
              <Quote className="w-10 h-10 text-orange-500 mb-4 group-hover:scale-110 transition" />
              <p className="text-white/80 text-lg mb-6 leading-relaxed">{item.text}</p>
              <div>
                <p className="text-white font-bold">{item.name}</p>
                <p className="text-white/60 text-sm">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
