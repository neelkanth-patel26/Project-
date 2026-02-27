'use client'

import { motion } from 'framer-motion'
import { User, Phone, Mail, Linkedin, Instagram } from 'lucide-react'

export default function Contact() {
  const icons = [User, Phone, Mail, Linkedin, Instagram]
  
  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-orange-500 text-sm mb-4 uppercase tracking-wider">Get In Touch</p>
            <h2 className="text-white text-5xl md:text-6xl font-bold leading-tight mb-6">
              Let's Create<br />Something Amazing
            </h2>
            <p className="text-white/70 text-lg">
              Ready to bring your vision to life? Reach out and let's start building something great together.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {[
              { label: 'Name', value: 'Dhruv Nayak' },
              { label: 'Phone', value: '9409040586', href: 'tel:9409040586' },
              { label: 'Email', value: 'dhruvnayak2244@gmail.com', href: 'mailto:dhruvnayak2244@gmail.com' },
              { label: 'LinkedIn', value: 'epikdhruvnayak', href: 'https://www.linkedin.com/in/epikdhruvnayak/' },
              { label: 'Instagram', value: '@the.off.screen', href: 'https://www.instagram.com/the.off.screen' },
            ].map((item, i) => {
              const Icon = icons[i]
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.02, x: 10 }}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition cursor-pointer group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center group-hover:bg-orange-500 transition">
                      <Icon className="w-6 h-6 text-orange-500 group-hover:text-white transition" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white/60 text-xs uppercase tracking-wider mb-1">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="text-white font-semibold group-hover:text-orange-500 transition">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-white font-semibold">{item.value}</p>
                      )}
                    </div>
                    {item.href && <span className="text-white/40 group-hover:text-orange-500 transition">→</span>}
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
