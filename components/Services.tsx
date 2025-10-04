'use client'

import { motion } from 'framer-motion'

const services = [
  {
    title: 'Innovation Strategy',
    description: 'We work with you to understand your customers, your business, and your vision to define a clear path forward.',
    hasArrow: true
  },
  {
    title: 'Technology Solutions',
    description: 'We use cutting-edge technology to build scalable, secure, and user-friendly digital products and services.',
  },
  {
    title: 'Digital Experience',
    description: 'We create engaging digital experiences that are intuitive, beautiful, and accessible to everyone.',
  },
  {
    title: 'Transformation Labs',
    description: 'We partner with you to rapidly prototype, test, and launch new products and services.',
  }
]

export default function Services() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-card-dark text-text-dark p-8 rounded-lg"
    >
      <h3 className="text-2xl font-bold">Our Services</h3>
      <p className="text-sm text-text-secondary-dark mt-2">
        We combine research, strategy, design, and technology to help organizations build what's next and stay ahead of the changing world.
      </p>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            whileHover={{ scale: 1.03, borderColor: '#E65C00' }}
            className="border border-gray-700 p-4 rounded-lg transition-colors"
          >
            <div className="flex justify-between items-center">
              <h4 className="font-semibold">{service.title}</h4>
              {service.hasArrow && (
                <span className="material-icons text-primary">arrow_forward</span>
              )}
            </div>
            <p className="text-xs text-text-secondary-dark mt-2">{service.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}