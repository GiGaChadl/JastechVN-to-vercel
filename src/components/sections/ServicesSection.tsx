import { useTranslations } from 'next-intl'
import { SectionTitle } from '@/components/retro/icons'
import {
  ServicesShelf,
  type ShelfService,
} from '@/components/retro/services-shelf'

interface ServicesSectionProps {
  locale: string
}

const SPINES = ['Web', 'Mobile', 'Support']

/* Services as a shelf of field manuals (beui bookshelf). */
export function ServicesSection(_props: ServicesSectionProps) {
  const t = useTranslations('home.services')
  const items = t.raw('items') as {
    id: string
    title: string
    desc: string
    features: string[]
  }[]

  const services: ShelfService[] = items.map((item, i) => ({
    id: item.id,
    spine: SPINES[i] ?? item.id,
    title: item.title,
    desc: item.desc,
    features: item.features,
  }))

  return (
    <section id="services" className="r-sec" style={{ paddingTop: 40 }}>
      <div className="r-wrap">
        <SectionTitle title={t('title')}>{t('subtitle')}</SectionTitle>
        <ServicesShelf services={services} shelfLabel={t('title')} />
      </div>
    </section>
  )
}
