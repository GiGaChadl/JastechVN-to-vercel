import { ContactCtaSection } from '@/components/sections/ContactCtaSection'
import { RecaptchaProvider } from '@/components/providers/RecaptchaProvider'

export default function ContactPage() {
  return (
    <RecaptchaProvider>
      <main className="flex-1 flex flex-col">
        <ContactCtaSection headingLevel="h1" />
      </main>
    </RecaptchaProvider>
  )
}
