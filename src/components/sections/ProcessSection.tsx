import { useTranslations } from 'next-intl'
import { SectionTitle } from '@/components/retro/icons'
import { TzBoard } from '@/components/retro/tz-board'
import { NumberTicker } from '@/components/motion/number-ticker'

/* Delivery process as a launch countdown: T-minus 5 … lift off. */
export function ProcessSection() {
  const t = useTranslations('home.process')

  return (
    <section id="process" className="r-sec">
      <div className="r-wrap">
        <SectionTitle title={t('title')}>{t('subtitle')}</SectionTitle>
        <ol className="r-countdown">
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const go = i === 5
            return (
              <li key={i} className={`r-cd${go ? ' go' : ''}`}>
                <span className="r-dial" aria-hidden="true">
                  <span>
                    <small>{go ? 'LIFT' : 'T-MINUS'}</small>
                    {go ? 'OFF' : <NumberTicker value={5 - i} duration={1.1} stagger={0} />}
                  </span>
                </span>
                <div>
                  <h3>{t(`steps.${i}.name`)}</h3>
                  <p>{t(`steps.${i}.desc`)}</p>
                </div>
              </li>
            )
          })}
        </ol>
        <TzBoard tokyo={t('tzTokyo')} hanoi={t('tzHanoi')} gap={t('tzGap')} liveLabel={t('tzLive')} />
      </div>
    </section>
  )
}
