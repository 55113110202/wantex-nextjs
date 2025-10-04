'use client'

import Header from '@/components/Header'
import Services from '@/components/Services'
import Projects from '@/components/Projects'
import About from '@/components/About'
import PoweringNext from '@/components/PoweringNext'
import CTACards from '@/components/CTACards'
import Testimonials from '@/components/Testimonials'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark">
      <div className="max-w-7xl mx-auto p-4 md:p-8">
        <Header />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <Services />
          <Projects />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <About />
          <PoweringNext />
        </div>
        <CTACards />
        <div className="bg-card-dark text-text-dark p-8 rounded-lg mt-8 text-center">
          <p className="text-sm text-text-secondary-dark">W/04</p>
          <h3 className="text-2xl font-bold mt-2">Beyond Services</h3>
          <p className="text-2xl font-bold">A Partnership for the Future</p>
        </div>
        <Testimonials />
        <Footer />
      </div>
    </main>
  )
}