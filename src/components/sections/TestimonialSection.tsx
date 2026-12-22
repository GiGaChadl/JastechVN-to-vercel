import { useTranslations } from 'next-intl'
import { SectionTitle } from '@/components/retro/icons'

/* Client voices as newsreel television sets. All placeholder (サンプル). */
export function TestimonialSection() {
  const t = useTranslations('home.testimonial')
  const tCommon = useTranslations('common')
  const users = ['user1', 'user2', 'user3', 'user4', 'user5']

  const reel = (u: string, lead = false) => (
    <figure key={u} className={`r-reel${lead ? ' lead' : ''}`}>
      <div className="r-set">
        <p>{t(`${u}.quote`)}</p>
      </div>
      <figcaption>
        <b>{t(`${u}.name`)}</b>
        {t(`${u}.designation`)}
      </figcaption>
    </figure>
  )

  return (
    <section id="testimonials" className="r-sec">
      <div className="r-wrap">
        <SectionTitle title={t('title')}>
          <span className="r-sample">{tCommon('sample')}</span> {t('note')}
        </SectionTitle>
        <div className="r-reels">{users.slice(0, 3).map((u, i) => reel(u, i === 0))}</div>
        <div className="r-reels more">{users.slice(3).map((u) => reel(u))}</div>
      </div>
    </section>
  )
}
