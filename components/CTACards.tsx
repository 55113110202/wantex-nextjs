'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function CTACards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        whileHover={{ scale: 1.02 }}
        className="bg-card-dark text-text-dark p-8 rounded-lg flex flex-col items-center text-center"
      >
        <Image
          alt="Abstract swirling light pattern"
          className="w-full h-40 object-cover rounded-lg mb-6"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAd0ijeyFvLoAxD7_iLeXBvWf_3TCeo3fvEQn2Ij46WXX0NVTJicDYFQ2RyLEfY-KSbre9ztAfd0GcPcz5YCzuis9Iy7k4rYc2sXmHPmsXHS0ibvZFvy8pt0TU70JAEV2eHozaCHityP6OUAQ1PQVntKbjs__9fyYdYp8aRALWcwbdVizq_Xesjr4--53AqVvh7Qy-QB71v2hh_62KMQ41rd0VRQX0KBXA6KfQLlB-q2lTAeoU0mz-ezdO3-AYcOKV5H9QQeGRm3Ec"
          width={600}
          height={160}
        />
        <p className="text-sm text-text-secondary-dark">Tomorrow doesn't wait. Neither do we.</p>
        <motion.button 
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          className="mt-4 bg-primary text-text-dark p-2 rounded-full"
        >
          <span className="material-icons">arrow_forward</span>
        </motion.button>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        whileHover={{ scale: 1.02 }}
        className="bg-card-dark text-text-dark p-8 rounded-lg flex flex-col justify-between items-center text-center"
      >
        <p className="text-sm">V01</p>
        <motion.div
          animate={{ rotateY: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <Image
            alt="Abstract wireframe logo"
            className="my-4 h-24 w-auto"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCeTvHmANnn03y0gkh55R0cqXBbJEXXRc_IgYOjlVl4NY0NlK3p5hzEqKWPc95Lq4zL8oKtUR7LAaCU_RtF1yOI12bD79DiPtoBX339UEj4tmEpQEkzVnZMfcGrVnDGCarrshWx2g05G6CP1gU97dj6kBWB6bmqLFxV76Ffwg9teJG5iviwOLVPht05YqmupAZ2Cwk7y9tVMtCNqJpT5Zk3w71Fobj0pGu1ltUUPI7Df3G5OaKyjrWRFrQqquNkP_fOkuPIJDSPVDI"
            width={96}
            height={96}
          />
        </motion.div>
        <motion.p 
          whileHover={{ scale: 1.1 }}
          className="text-2xl font-bold cursor-pointer"
        >
          START
        </motion.p>
      </motion.div>
    </div>
  )
}