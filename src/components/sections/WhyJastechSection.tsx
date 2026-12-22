import { useTranslations } from 'next-intl'
import { Icon, SectionTitle, type IconName } from '@/components/retro/icons'

const icons: IconName[] = ['lang', 'check', 'eye', 'file', 'shield', 'link']

/* Reasons as an instrument panel: six indicator lamps, all lit. */
export function WhyJastechSection() {
  const t = useTranslations('home.whyJastech')

  return (
    <section id="why-jastech" className="r-sec">
      <div className="r-wrap">
        <SectionTitle title={t('title')}>{t('subtitle')}</SectionTitle>
        <div className="r-panel">
          <div className="r-lamps">
            {icons.map((icon, i) => (
              <div key={icon} className="r-lamp">
                <span className="r-bulb">
                  <Icon name={icon} />
                </span>
                <div>
                  <h3>{t(`points.${i}.title`)}</h3>
                  <p>{t(`points.${i}.desc`)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="r-panel-foot r-lbl" aria-hidden="true">
            <span>All systems go</span>
            <span>{t('panelFoot')}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
