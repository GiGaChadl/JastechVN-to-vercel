import { useTranslations } from 'next-intl'
import { NightSky } from '@/components/retro/icons'

export function HeroSection() {
  const t = useTranslations('capability')

  return (
    <section className="r-phero">
      <NightSky />
      <div className="r-wrap r-phero-grid">
        <div>
          <h1>{t('title')}</h1>
          <p>{t('description')}</p>
        </div>
        <svg viewBox="0 0 300 300" aria-hidden="true" style={{ width: '100%', maxWidth: 380, justifySelf: 'center' }}>
          <g fill="none" stroke="#8fc9c4" strokeWidth="2">
            <ellipse cx="150" cy="150" rx="140" ry="50" />
            <ellipse cx="150" cy="150" rx="140" ry="50" transform="rotate(60 150 150)" />
            <ellipse cx="150" cy="150" rx="140" ry="50" transform="rotate(-60 150 150)" />
          </g>
          <circle cx="150" cy="150" r="34" fill="#fbf6e9" stroke="#16233f" strokeWidth="3" />
          <circle cx="150" cy="150" r="12" fill="#e45d27" />
          <circle cx="290" cy="150" r="9" fill="#f0b43c" />
          <circle cx="80" cy="29" r="7" fill="#f0b43c" />
          <circle cx="80" cy="271" r="7" fill="#8fc9c4" />
        </svg>
      </div>
    </section>
  )
}
