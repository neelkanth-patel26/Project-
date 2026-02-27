'use client'

import { motion } from 'framer-motion'
import { MessageSquare, Lightbulb, Code2, Rocket } from 'lucide-react'

export default function Process() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-orange-500 text-sm mb-4 uppercase tracking-wider">How I Work</p>
          <h2 className="text-white text-5xl md:text-6xl font-bold">My Process</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            { icon: MessageSquare, title: 'Discover', desc: 'Understanding your vision, goals, and target audience through research', color: 'from-orange-600 to-orange-500' },
            { icon: Lightbulb, title: 'Design', desc: 'Creating innovative concepts and iterating based on your feedback', color: 'from-orange-500 to-red-500' },
            { icon: Code2, title: 'Develop', desc: 'Building with clean, scalable code following best practices', color: 'from-red-500 to-orange-600' },
            { icon: Rocket, title: 'Launch', desc: 'Deploying your project and ensuring optimal performance', color: 'from-orange-600 to-orange-500' }
          ].map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.03, y: -5 }}
                className="p-8 cursor-pointer group relative"
              >
                <div className="flex items-start gap-6">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center flex-shrink-0"
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <div>
                    <h3 className="text-white text-2xl font-bold mb-2">{item.title}</h3>
                    <p className="text-white/90 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
                <div className="absolute top-4 right-4 text-white/20 text-7xl font-black">0{i + 1}</div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
