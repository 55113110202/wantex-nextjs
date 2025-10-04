'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function Header() {
  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-background-dark text-text-dark py-6 px-8 rounded-lg"
    >
      <div className="flex justify-between items-center">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-2xl font-bold"
        >
          Wantex.
        </motion.h1>
        <nav className="hidden md:flex items-center space-x-6">
          {['ABOUT', 'SERVICE+', 'PROJECTS+', 'CONTACT+'].map((item, i) => (
            <motion.a
              key={item}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.05 }}
              className="text-sm font-medium cursor-pointer"
              href="#"
            >
              {item}
            </motion.a>
          ))}
        </nav>
        <motion.button 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="hidden md:block bg-text-dark text-background-dark px-4 py-2 rounded-md text-sm font-medium"
        >
          Work with Us
        </motion.button>
        <button className="md:hidden">
          <span className="material-icons">menu</span>
        </button>
      </div>
      <div className="mt-20 text-center relative">
        <Image
          alt="Abstract sphere of dots"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCp7TH6bLnZXS7TbO62c0Ur3EnRlNkSi3jTAdVsEqtRbCg2vRYqM_jIgSAHwgvvkOxO58jjPHejU-avUIN4i5gr0DRzgDNCGWtWjJqLj9XTiF2S8dqcGN25J8-JFmT3XiMb_i4zv-UuXGq3jYtOB1qXTuMOaxN5sHYXXN2FT4XgEU61F_mpTFBkjSA2SLN5dmbrqR6aklW9er6ANu4l9cJ3bwHgXCUlr0IKU3fLot-MpVNkX7SFv7izNf9VD0zSGS94kPiqn_g6fc4"
          width={1200}
          height={400}
        />
        <div className="relative z-10">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="text-sm text-text-secondary-dark"
          >
            W/04
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold mt-4 max-w-3xl mx-auto"
          >
            Turning today's ambitions into tomorrow's realities through innovation, vision, and technology.
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="mt-8 flex justify-center space-x-4"
          >
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-text-dark text-background-dark px-6 py-3 rounded-md text-sm font-medium"
            >
              Book a call
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-text-dark px-6 py-3 rounded-md text-sm font-medium"
            >
              Explore What's Next
            </motion.button>
          </motion.div>
        </div>
      </div>
    </motion.header>
  )
}