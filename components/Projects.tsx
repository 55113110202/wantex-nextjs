'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const projects = [
  {
    name: 'Strgr (Ai Powered Infrastructure)',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqQFTZ8yDM57sjTC9WcjMHJoLun6FrVza5XWKY_3MB6QH7opOCJLVMxPd1rNY2cL5pBdFD_M-929UoU0dUHSDRvaBH5eVYbI-paNteth3V6E-psieaXqcj5zLgiLOC4I_FoDpWRLPPaOyzKIEsyzrUj9BOxW3X-3hiSgPaX6PHVd-WWsUmB6UPXicC-j9Hr2zVr2Z-_lW8CMdun-pKS9M7dl_vyLZt4Z1wg20Oj4vh6au1eN04N3gtmLMZSCv_Gm2AaYswweu4Y7M'
  },
  {
    name: 'Non-Fungible (Digital Collectibles)',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA8sIi2xiXudcpHnEog2E-a9CIbmZ66A-tq9Pb3kRIlLOVjAMNd06Wx683MRpN-qF-n5wm-_HAtij0jGyoldRHWPGUEDWBOfsAFOifyyU_xYIaB5xhKd39i2-JA6XSS8V0gopvU86MI5kV1mSFmw34-h2ElZ65symbCOz8b2gLASioF7ECqvOirSEiFuOPZ95QkzkXIngA6rkkQKUhHAidAqoWltrca_ljRKQCn1YM0_D88BRF4Jo0BpRmMaFQZUIjKkRCJXplqtH4'
  },
  {
    name: 'Helix (Smart Ecosystem Design)',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAwUFGD5-Ex-mKMxCv34ooyDmOgwOq59_uf_zvPFDMVcRU0hiu7GLoh7jvlrEwdWtJAD6k8tAOO7GMq-lx-bVXZ7qbUCvMvRbqEarbHgc6DWpOquxTgA3t-965TZT0tnmYHd6g57tQnoVhmVpm61QLoni-kF-f0GG-eux41MQlkNgH1UI4ePqs-cD6WsvmhxQJ3-_tf29Ua4GMHfR2rkZfMrTJXHvKoOcnJiLZ7QgWnl-N2e7EgGO38_ZpvTkvlJcqx4bmpCwgAgqU'
  },
  {
    name: 'Amber (Cloud Transformation)',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDoClU8bGgHKJZ8AydFrKSqdQ-PV_jLr-vi0YAcBCnG6xljE12cqMdkp5Pj0PiJZtEOkX5NLRID8whziXc1yqRsCmjZO0fwYE7H-jmjdXT7T0B3MOmQn914nXrFhs8LzGUAbHxcKulR9tLEmm_SKRL-53Subs58u64dqFrG6pstlXG1aL-S1e8FyIM4do4f8nAzItMVdGzSuuTMuUWQFl76mNHQ32cv-L60hAdKHWlqZzG79F0BmQEQ3wkQFYKaHt2LhRVGKKPv4r0'
  },
  {
    name: 'Jurist (Web3 for Security)',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJSa1nA8EQDpHduKTBDEwPN7zJBsKwPwzyRbc0oo7ek-tTlJibxzNFmdUWzpNMAJxwQMnREqcqIYcTinuuM87gk63RUz6u2Q0mNzeiZbGSDoGSrgQI2D__diUzgjZI_3Qc5GIR-w6cvmsOZ1t7lkmucJ85EBuqnJuPq6h_alBg9t09khytzhpxd4och4FDO9UKzjLLLwb_9RaVrnNGnDr6E5H7zbLEURWboENQ0h0i7laaNVbkmKvQF4GLMxK5AaKdROQsTfNQE1c'
  }
]

export default function Projects() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-card-light dark:bg-card-dark p-8 rounded-lg"
    >
      <h3 className="text-lg font-semibold">PROJECTS</h3>
      <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mt-2">
        We partner with forward-thinking organizations to design, build, and launch digital products and services that a lot of users could use.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
        {projects.map((project, i) => (
          <motion.div
            key={project.name}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <Image
              alt={project.name}
              className="rounded-lg aspect-square object-cover"
              src={project.image}
              width={300}
              height={300}
            />
            <p className="text-xs mt-2">{project.name}</p>
          </motion.div>
        ))}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.4 }}
          whileHover={{ scale: 1.05, rotate: 5 }}
        >
          <div className="bg-primary text-text-dark flex items-center justify-center rounded-lg aspect-square cursor-pointer">
            <span className="material-icons">arrow_forward</span>
          </div>
          <p className="text-xs mt-2 text-primary">View All Projects</p>
        </motion.div>
      </div>
    </motion.div>
  )
}