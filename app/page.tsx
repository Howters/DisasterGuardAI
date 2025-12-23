'use client'

import { useState } from 'react'
import Navigation from '@/components/Navigation'
import HeroSection from '@/components/HeroSection'
import FeaturesSection from '@/components/FeaturesSection'
import DataInsights from '@/components/DataInsights'
import CTASection from '@/components/CTASection'
import Footer from '@/components/Footer'

export default function Home() {
  const [showDemo, setShowDemo] = useState(false)

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navigation onDemoClick={() => setShowDemo(true)} />
      <HeroSection />
      <FeaturesSection />
      <DataInsights />
      <CTASection />
      <Footer />
    </main>
  )
}


