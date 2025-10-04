'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <motion.footer 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-card-dark text-text-dark mt-8 p-8 rounded-lg"
    >
      <div className="flex flex-col md:flex-row justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-center md:text-left mb-6 md:mb-0"
        >
          <h1 className="text-4xl font-bold">Wantex.</h1>
          <p className="text-xs text-text-secondary-dark mt-2">All Rights are Reserved. @2025</p>
        </motion.div>
        <div className="flex space-x-16 text-center md:text-left mb-6 md:mb-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <h4 className="font-semibold text-sm">Pages</h4>
            <ul className="text-sm text-text-secondary-dark mt-2 space-y-1">
              {['Home', 'Service', 'About', 'Contact'].map((item, i) => (
                <motion.li 
                  key={item}
                  whileHover={{ x: 5, color: '#E65C00' }}
                  transition={{ duration: 0.2 }}
                >
                  <a href="#" className="cursor-pointer">{item}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <h4 className="font-semibold text-sm">Follow Us</h4>
            <ul className="text-sm text-text-secondary-dark mt-2 space-y-1">
              {['Dribbble', 'Instagram'].map((item) => (
                <motion.li 
                  key={item}
                  whileHover={{ x: 5, color: '#E65C00' }}
                  transition={{ duration: 0.2 }}
                >
                  <a href="#" className="cursor-pointer">{item}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
        <motion.button 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-primary text-text-dark px-6 py-3 rounded-md text-sm font-medium"
        >
          Let's Shape the Future Together
        </motion.button>
      </div>
    </motion.footer>
  )
}