'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function PoweringNext() {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-card-light dark:bg-card-dark p-8 rounded-lg flex flex-col justify-between"
    >
      <div>
        <motion.h3 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-2xl font-bold"
        >
          Powering What's Next. At a Glance
        </motion.h3>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-sm text-text-secondary-light dark:text-text-secondary-dark mt-2"
        >
          We provide a unique combination of strategic insight, cutting-edge technology, and human-centered design.
        </motion.p>
        <div className="mt-4 space-y-2 text-sm">
          <p className="font-bold">Innovation, Delivered.</p>
          {['Next-Gen Technology Solutions', 'Digital Ecosystem Design', 'Innovation Labs & R&D'].map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.1, duration: 0.4 }}
              className="flex items-center text-xs text-text-secondary-light dark:text-text-secondary-dark"
            >
              <span className="material-icons text-primary mr-2">check_circle</span>
              {item}
            </motion.div>
          ))}
        </div>
      </div>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="mt-8 flex justify-between items-end"
      >
        <Image
          alt="Wantex logo stylized"
          className="h-10 w-auto"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyEDi3lXgfHcDL4k_Gm7t4EecFFzhE2vlC90DEXp4WLpXhmIGESAFECK0ix8YwnQoiWSDkdgjqkRnpeBveFhZsN1hFjNvkiHKkZKXIWJgXVbCc13bC6BD-wUtjjCsd_-dpz8P6FukcYA6WAL3EswATp3ufommH-oUZWoM0Qkv47vPfdEcrR-MdCSijnGpz2XGE8cKBheHeYMuqh3_YK67lNZHZU3nbft4L0MdLevO7LEyQ7IoLaf6EpPz3mAhspp6lS3nUmRGsV78"
          width={120}
          height={40}
        />
        <motion.div whileHover={{ scale: 1.05 }}>
          <Image
            alt="Abstract hand interaction"
            className="w-1/2 rounded-lg ml-auto"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB41-AzaBrJxVrlNP1it5F6SMLhZo1j7Wcsye5UGC6Rsb4HF8t7d4ckoPaU0NB-0jGv8Z8tFVONwjoGdbubFEcA-2Yxh8E5uRysG6bvjwA_CqdggjtHQyQeSkNpfi6TMRI3dXEo4BhlP50tR7E1hkFACYFQJs-CnvOtg9WePu5O1_8ve5-xpvdM7e9Hp0bB3YqLnmYdsUGMPnIOmtIZ-mag7h8R9HjG7ok4aDys-EWYtB3KvmHKbdXsyL7WBDT79f5-hTpVHdJAJVg"
            width={200}
            height={150}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  )
}