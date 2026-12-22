import { ProcessSection } from '@/components/sections/ProcessSection'
import { InsightsSection } from '@/components/sections/InsightsSection'
import { HeroSection } from './HeroSection'

export default function CapabilitiesPage() {
  return (
    <main className="flex-1 overflow-x-clip">
      <HeroSection />
      <ProcessSection />
      <InsightsSection />
    </main>
  )
}
