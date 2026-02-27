'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

export default function Projects() {
  const projects = [
    { id: 1, title: 'Fashion Brand Identity', category: 'Branding', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80', link: '/projects/fashion-brand' },
    { id: 2, title: 'Audio Product Design', category: 'Product Design', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80', link: '/projects/audio-product' },
    { id: 3, title: 'Cosmetic Packaging', category: 'Packaging', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80', link: '/projects/cosmetic-packaging' }
  ]

  return (
    <section id="projects" className="py-20 px-4 relative overflow-hidden">
      {/* Animated SVG Grid */}
      <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <motion.path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="#ea580c"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-orange-500 text-sm mb-4 uppercase tracking-wider">Portfolio</p>
          <h2 className="text-white text-5xl md:text-6xl font-bold">Featured Projects</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <Link key={project.id} href={project.link}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/5] bg-gray-900 rounded-3xl overflow-hidden relative mb-4">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <motion.div
                    className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    whileHover={{ scale: 1.1, rotate: 45 }}
                  >
                    <ArrowUpRight className="w-6 h-6 text-orange-600" />
                  </motion.div>
                </div>
                <div>
                  <p className="text-orange-500 text-sm mb-2 uppercase tracking-wider">{project.category}</p>
                  <h3 className="text-white text-2xl font-bold group-hover:text-orange-500 transition-colors">{project.title}</h3>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
