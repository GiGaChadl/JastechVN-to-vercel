import { WhyJastechSection } from '@/components/sections/WhyJastechSection'
import { DeliveryCapabilitySection } from '@/components/sections/DeliveryCapabilitySection'
import { TestimonialSection } from '@/components/sections/TestimonialSection'
import { HeroSection } from './HeroSection'

export default function AboutPage() {
  return (
    <main className="flex-1 overflow-x-clip">
      <HeroSection />
      <WhyJastechSection />
      <DeliveryCapabilitySection />
      <TestimonialSection />
    </main>
  )
}
