'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const testimonials = [
  {
    quote: "Wantex has been an indispensable partner in our digital transformation journey. Their innovative strategies and flawless execution have propelled our business forward. They're not just a vendor; they're an extension of our team.",
    name: 'Sarah Johnson',
    title: 'CEO, InnovateCorp',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALHVXPSPtjZcJkkOdY_3-Hf2GJzJNlh6tDD5KevTb1UU5IhNlm5RJEpCFOmFNY3bR1w9eMzJndi602N_TMP6YiA71xj1-K8iCkAskJRBOunXed3NPXm5-NsvaX7yv5b5Fax0iYK-xwCn0orlnlrhK4k0wbDixFgmkD-c1Xht7uWcadLwT5M1QE7kCxMiv2Wwv5MOSk5YyEKEnHlTdVeES-pG1sVpranGqR3pKU_emuCzIs_qMtaxbj6sNt3zEIuzAugECrnMsjxkA'
  },
  {
    quote: "The team at Wantex consistently delivers exceptional results. Their deep understanding of technology and user experience has been critical to the success of our new platform. We couldn't be happier with the collaboration.",
    name: 'Michael Chen',
    title: 'CTO, QuantumLeap',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQWCs2BPrq4wE4LBLRpE5Q5aeTLE6wHwueWld9ciq5c5qebduSSohEfU-CfH8oilhdgsI9-J4WIaa163IRr_sZVWFjQrY6rN7CgLkYCE5gTF8qFeCZ0zaVk5SyZys9Y02zG9b1mOGK6_yWNoQSTuUNoT_pCf1kXcYHRUBzH84wWqzk5T9PernV20iAXsqLpP_RVwVib2Gw1w0nzAw7m93XTYLKMPAs_kYpZERcCkFrwSCfAukY8x8k0mSBtUsv6mWCAIT6JEtRV18'
  }
]

export default function Testimonials() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-card-light dark:bg-card-dark p-8 rounded-lg mt-8"
    >
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-bold text-text-light dark:text-text-dark">Trusted by Industry Leaders</h3>
        <div className="flex space-x-2">
          <motion.button 
            whileHover={{ scale: 1.1, x: -5 }}
            whileTap={{ scale: 0.9 }}
            className="bg-gray-200 dark:bg-gray-700 p-2 rounded-full text-text-light dark:text-text-dark"
          >
            <span className="material-icons">arrow_back</span>
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.1, x: 5 }}
            whileTap={{ scale: 0.9 }}
            className="bg-gray-200 dark:bg-gray-700 p-2 rounded-full text-text-light dark:text-text-dark"
          >
            <span className="material-icons">arrow_forward</span>
          </motion.button>
        </div>
      </div>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        {testimonials.map((testimonial, i) => (
          <motion.div
            key={testimonial.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2, duration: 0.5 }}
            whileHover={{ scale: 1.02, y: -5 }}
            className="bg-background-light dark:bg-background-dark p-6 rounded-lg"
          >
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm">
              "{testimonial.quote}"
            </p>
            <div className="flex items-center mt-4">
              <Image
                alt={testimonial.name}
                className="w-12 h-12 rounded-full object-cover"
                src={testimonial.image}
                width={48}
                height={48}
              />
              <div className="ml-4">
                <p className="font-semibold text-text-light dark:text-text-dark">{testimonial.name}</p>
                <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">{testimonial.title}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}