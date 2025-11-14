import { Hero } from '@/components/Hero'
import { Problems } from '@/components/Problems'
import { Solution } from '@/components/Solution'
import { Scenarios } from '@/components/Scenarios'
import { Dashboard } from '@/components/Dashboard'
import { Benefits } from '@/components/Benefits'
import { PoC } from '@/components/PoC'
import { FAQ } from '@/components/FAQ'
import { CTA } from '@/components/CTA'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Problems />
      <Solution />
      <Scenarios />
      <Dashboard />
      <Benefits />
      <PoC />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  )
}
