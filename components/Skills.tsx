'use client'

import { motion } from 'framer-motion'
import { Brain, Code, Shield, Palette, Zap, Layers } from 'lucide-react'

export default function Skills() {
  const skills = [
    { name: 'AI/ML', icon: Brain },
    { name: 'Web Development', icon: Code },
    { name: 'Cybersecurity', icon: Shield },
    { name: 'UI/UX Design', icon: Palette },
    { name: 'React & Next.js', icon: Zap },
    { name: 'Brand Strategy', icon: Layers }
  ]

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-orange-500 text-sm mb-4 uppercase tracking-wider">Expertise</p>
            <h2 className="text-white text-5xl md:text-6xl font-bold leading-tight mb-6">
              Skills &<br />Technologies
            </h2>
            <p className="text-white/70 text-lg">
              Combining creativity with technical expertise to deliver exceptional results across multiple domains.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {skills.map((skill, i) => {
              const Icon = skill.icon
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  className="bg-orange-600 rounded-2xl p-6 cursor-pointer group"
                >
                  <Icon className="w-8 h-8 text-white mb-3" />
                  <p className="text-white font-bold text-lg">{skill.name}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
