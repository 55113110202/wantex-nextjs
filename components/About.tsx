'use client'

import { motion } from 'framer-motion'

export default function About() {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-card-light dark:bg-card-dark p-8 rounded-lg"
    >
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="text-sm text-text-secondary-light dark:text-text-secondary-dark"
      >
        ABOUT WANTEX
      </motion.p>
      <motion.h3 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="text-3xl font-bold mt-4"
      >
        Beyond Services. A Partnership for the Future.
      </motion.h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <p className="text-sm">
            We don't just provide services. We co-create tomorrow's opportunities with deep research, and technology.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
            At W/DA, we believe innovation is more than a buzzword it's a state of mind.
          </p>
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mt-4">
            Our mission is to transform today's ambitions into tomorrow's realities. We do this by applying a potent blend of deep strategic insight, cutting-edge technology, and human creativity.
          </p>
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mt-4">
            We move beyond traditional services to deliver clarity, scalability, and impact, helping organizations not only adapt to the future, but shape it.
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}