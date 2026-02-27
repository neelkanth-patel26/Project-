'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, User, Briefcase } from 'lucide-react'

export default function FashionBrand() {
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
          <Link href="/#projects" className="text-orange-500 hover:text-orange-400 mb-8 inline-flex items-center gap-2 group transition">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Projects
          </Link>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <motion.p 
            whileHover={{ x: 5 }}
            className="text-orange-500 text-sm mb-4 uppercase tracking-wider inline-block"
          >
            Branding
          </motion.p>
          <h1 className="text-white text-5xl md:text-7xl font-bold mb-6 leading-tight">Fashion Brand Identity</h1>
          <p className="text-white/70 text-xl">Creating a unique visual identity for a modern fashion brand</p>
        </motion.div>

        <div className="grid gap-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.02 }}
            className="overflow-hidden rounded-3xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=80"
              alt="Fashion Brand"
              className="w-full"
            />
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80',
              'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80'
            ].map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                whileHover={{ scale: 1.05, rotate: i === 0 ? -2 : 2 }}
                className="overflow-hidden rounded-3xl cursor-pointer"
              >
                <img src={src} alt="Fashion Detail" className="w-full" />
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-12 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10"
        >
          <h2 className="text-white text-2xl font-bold mb-6">Project Details</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: User, label: 'Client', value: 'Fashion Brand Co.' },
              { icon: Calendar, label: 'Year', value: '2024' },
              { icon: Briefcase, label: 'Services', value: 'Brand Identity, Logo Design' }
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-orange-500 text-xs mb-1 uppercase tracking-wider">{item.label}</p>
                    <p className="text-white/90">{item.value}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16"
        >
          <h2 className="text-white text-4xl font-bold mb-12">Project Roadmap</h2>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-600 to-transparent" />
            <div className="space-y-8">
              {[
                { phase: 'Discovery', desc: 'Research, competitor analysis, and brand positioning', duration: '2 weeks' },
                { phase: 'Concept', desc: 'Initial design concepts and mood boards', duration: '3 weeks' },
                { phase: 'Design', desc: 'Logo design, color palette, and typography', duration: '4 weeks' },
                { phase: 'Refinement', desc: 'Client feedback and design iterations', duration: '2 weeks' },
                { phase: 'Delivery', desc: 'Final assets and brand guidelines', duration: '1 week' }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 + i * 0.1 }}
                  whileHover={{ x: 10 }}
                  className="flex gap-6 items-start relative"
                >
                  <motion.div 
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0 relative z-10 cursor-pointer"
                  >
                    <span className="text-white font-bold">{i + 1}</span>
                  </motion.div>
                  <div className="flex-1 bg-white/5 rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition">
                    <h3 className="text-white text-xl font-bold mb-2">{item.phase}</h3>
                    <p className="text-white/70 mb-2">{item.desc}</p>
                    <p className="text-orange-500 text-sm font-semibold">{item.duration}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.4 }}
          whileHover={{ scale: 1.02 }}
          className="mt-16 bg-gradient-to-br from-orange-600 to-red-600 rounded-3xl p-12 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative z-10">
            <h2 className="text-white text-3xl font-bold mb-8">Results & Impact</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { value: '300%', label: 'Increase in brand recognition' },
                { value: '50K+', label: 'Social media engagement' },
                { value: '95%', label: 'Client satisfaction rate' }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5 + i * 0.1 }}
                  whileHover={{ scale: 1.1, y: -10 }}
                  className="text-center"
                >
                  <p className="text-white text-5xl font-black mb-3">{item.value}</p>
                  <p className="text-white/90 text-lg">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.main>
  )
}
