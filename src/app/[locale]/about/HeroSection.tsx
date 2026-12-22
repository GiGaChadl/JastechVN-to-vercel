import { useTranslations } from 'next-intl'
import { NightSky } from '@/components/retro/icons'

export function HeroSection() {
  const t = useTranslations('about')

  return (
    <section className="r-phero">
      <NightSky />
      <div className="r-wrap r-phero-grid">
        <div>
          <h1>{t('title')}</h1>
          <p>{t('description')}</p>
        </div>
        <div className="r-crt">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1400&auto=format&fit=crop"
            alt="JASTECH team"
          />
        </div>
      </div>
    </section>
  )
}
