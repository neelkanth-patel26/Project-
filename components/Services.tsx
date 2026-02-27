'use client'

import { motion } from 'framer-motion'
import { Palette, Code, Shield, Layers } from 'lucide-react'

export default function Services() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-orange-500 text-sm mb-4 uppercase tracking-wider">What I Offer</p>
          <h2 className="text-white text-5xl md:text-6xl font-bold mb-4">Services</h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Comprehensive solutions tailored to bring your vision to life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            { 
              icon: Palette, 
              title: 'Brand Design', 
              desc: 'Creating unique visual identities that resonate with your audience and stand out in the market.',
              features: ['Logo Design', 'Brand Guidelines', 'Visual Identity']
            },
            { 
              icon: Code, 
              title: 'Web Development', 
              desc: 'Building responsive, fast, and modern websites using cutting-edge technologies like React and Next.js.',
              features: ['React/Next.js', 'Responsive Design', 'Performance Optimization']
            },
            { 
              icon: Shield, 
              title: 'Cybersecurity', 
              desc: 'Implementing robust security measures to protect your digital assets and ensure data privacy.',
              features: ['Security Audits', 'Penetration Testing', 'Secure Architecture']
            },
            { 
              icon: Layers, 
              title: 'AI/ML Solutions', 
              desc: 'Leveraging artificial intelligence and machine learning to solve complex problems and automate processes.',
              features: ['Predictive Models', 'Data Analysis', 'Automation']
            }
          ].map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.03, y: -5 }}
                className="bg-orange-600 rounded-3xl p-8 cursor-pointer group relative overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-black/20"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                />
                <div className="relative z-10">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.5 }}
                    className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6"
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-white text-2xl font-bold mb-3">{item.title}</h3>
                  <p className="text-white/80 mb-4 leading-relaxed">{item.desc}</p>
                  <div className="space-y-2">
                    {item.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-white rounded-full" />
                        <span className="text-white/90 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
