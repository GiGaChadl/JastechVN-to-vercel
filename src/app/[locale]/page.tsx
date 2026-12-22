import { HeroSection } from '@/components/sections/HeroSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { CaseStudiesSection } from '@/components/sections/CaseStudiesSection'
import { FaqSection } from '@/components/sections/FaqSection'
import { ContactCtaSection } from '@/components/sections/ContactCtaSection'
import { RecaptchaProvider } from '@/components/providers/RecaptchaProvider'

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  return (
    <main className="flex-1 overflow-x-clip">
      <HeroSection locale={locale} />
      <ServicesSection locale={locale} />
      <CaseStudiesSection />
      <FaqSection />
      <RecaptchaProvider>
        <ContactCtaSection />
      </RecaptchaProvider>
    </main>
  )
}
