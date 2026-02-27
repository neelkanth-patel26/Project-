'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export default function AudioProduct() {
  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen py-20 px-4"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Link href="/#projects" className="text-orange-500 hover:text-orange-400 mb-8 inline-block transition">
            ← Back to Projects
          </Link>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <p className="text-orange-500 text-sm mb-4 uppercase tracking-wider">Product Design</p>
          <h1 className="text-white text-5xl md:text-6xl font-bold mb-6">Audio Product Design</h1>
          <p className="text-white/70 text-lg">Designing premium audio products with exceptional user experience</p>
        </motion.div>

        <div className="grid gap-8">
          <motion.img 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&q=80"
            alt="Audio Product"
            className="w-full rounded-3xl"
          />
          <div className="grid md:grid-cols-2 gap-8">
            <motion.img 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              src="https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80"
              alt="Audio Detail"
              className="w-full rounded-3xl"
            />
            <motion.img 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              src="https://images.unsplash.com/photo-1545127398-14699f92334b?w=800&q=80"
              alt="Audio Detail"
              className="w-full rounded-3xl"
            />
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-12 bg-white/5 rounded-3xl p-8"
        >
          <h2 className="text-white text-2xl font-bold mb-4">Project Details</h2>
          <div className="grid md:grid-cols-3 gap-6 text-white/70">
            <div>
              <p className="text-orange-500 text-sm mb-2">Client</p>
              <p>Audio Tech Inc.</p>
            </div>
            <div>
              <p className="text-orange-500 text-sm mb-2">Year</p>
              <p>2024</p>
            </div>
            <div>
              <p className="text-orange-500 text-sm mb-2">Services</p>
              <p>Product Design, UI/UX, Prototyping</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12"
        >
          <h2 className="text-white text-3xl font-bold mb-8">Project Roadmap</h2>
          <div className="space-y-6">
            {[
              { phase: 'Research', desc: 'User research and market analysis', duration: '2 weeks' },
              { phase: 'Wireframing', desc: 'Low-fidelity prototypes and user flows', duration: '2 weeks' },
              { phase: 'Design', desc: 'High-fidelity UI design and interactions', duration: '4 weeks' },
              { phase: 'Prototyping', desc: 'Interactive prototype development', duration: '3 weeks' },
              { phase: 'Testing', desc: 'User testing and refinements', duration: '2 weeks' }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 + i * 0.1 }}
                className="flex gap-6 items-start"
              >
                <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">{i + 1}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-white text-xl font-bold mb-2">{item.phase}</h3>
                  <p className="text-white/70 mb-1">{item.desc}</p>
                  <p className="text-orange-500 text-sm">{item.duration}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="mt-12 bg-orange-600 rounded-3xl p-8"
        >
          <h2 className="text-white text-2xl font-bold mb-4">Results</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <p className="text-white text-4xl font-bold mb-2">4.8/5</p>
              <p className="text-white/90">User satisfaction rating</p>
            </div>
            <div>
              <p className="text-white text-4xl font-bold mb-2">10K+</p>
              <p className="text-white/90">Units sold in first month</p>
            </div>
            <div>
              <p className="text-white text-4xl font-bold mb-2">40%</p>
              <p className="text-white/90">Increase in user engagement</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.main>
  )
}
