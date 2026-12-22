import { useTranslations } from 'next-intl'
import { SectionTitle } from '@/components/retro/icons'

const images = [
  'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=800&auto=format&fit=crop',
]

/* Latest articles as projector slides. */
export function InsightsSection() {
  const t = useTranslations('home.insights')

  return (
    <section id="insights" className="r-sec r-dark">
      <div className="r-wrap">
        <SectionTitle title={t('title')}>{t('subtitle')}</SectionTitle>
        <div className="r-slides">
          {[0, 1, 2].map((i) => (
            <article key={i} className="r-slide">
              <div className="ph">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={images[i]} alt="" loading="lazy" />
              </div>
              <div className="cap">
                <div className="meta r-lbl">
                  <time dateTime={t(`items.${i}.date`).replace(/\./g, '-')}>{t(`items.${i}.date`)}</time>
                </div>
                <span className="res" style={{ fontSize: 13, marginTop: 6 }}>{t(`items.${i}.category`)}</span>
                <h3>{t(`items.${i}.title`)}</h3>
                <p className="body">{t(`items.${i}.excerpt`)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
