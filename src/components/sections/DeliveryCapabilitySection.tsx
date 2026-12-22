import { useTranslations } from 'next-intl'
import { SectionTitle } from '@/components/retro/icons'

const images = [
  'https://images.unsplash.com/photo-1560179707-f14e90ef3623?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=800&auto=format&fit=crop',
]

/* Japan–Vietnam hybrid delivery model, shown as three projector slides. */
export function DeliveryCapabilitySection() {
  const t = useTranslations('home.delivery')

  return (
    <section id="delivery" className="r-sec r-light" style={{ paddingTop: 0 }}>
      <div className="r-wrap">
        <SectionTitle title={t('title')}>{t('subtitle')}</SectionTitle>
        <div className="r-slides">
          {[0, 1, 2].map((i) => (
            <figure key={i} className="r-slide">
              <div className="ph">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={images[i]} alt="" loading="lazy" />
              </div>
              <figcaption className="cap">
                <h3>{t(`items.${i}.title`)}</h3>
                <span className="row">
                  <b>{t('problem')}</b>
                  {t(`items.${i}.problem`)}
                </span>
                <span className="row">
                  <b>{t('solution')}</b>
                  {t(`items.${i}.solution`)}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
