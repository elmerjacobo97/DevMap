import { Nav } from '@/components/Nav'
import { Hero } from '@/components/Hero'
import { Tagline } from '@/components/Tagline'
import { MenuSection } from '@/components/MenuSection'
import { StorySection } from '@/components/StorySection'
import { StatsSection } from '@/components/StatsSection'
import { ReservationCTA } from '@/components/ReservationCTA'
import { Footer } from '@/components/Footer'

export default function App() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0a0804' }}>
      <Nav />
      <Hero />
      <Tagline />
      <MenuSection />
      <StorySection />
      <StatsSection />
      <ReservationCTA />
      <Footer />
    </div>
  )
}
