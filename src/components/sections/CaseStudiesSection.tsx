import { useTranslations } from 'next-intl'
import { SectionTitle } from '@/components/retro/icons'
import { CaseViewer, type CaseItem } from '@/components/retro/case-viewer'

// Ảnh minh hoạ dự án (Unsplash) — thay bằng ảnh thật khi có.
const caseImages = [
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop', // B2B EC Platform
  'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop', // Smart Logistics App
  'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=800&auto=format&fit=crop', // Enterprise Cloud SaaS
]

export function CaseStudiesSection() {
  const t = useTranslations('home.caseStudies')
  const tCommon = useTranslations('common')

  const items: CaseItem[] = [0, 1, 2].map((i) => ({
    category: t(`items.${i}.category`),
    title: t(`items.${i}.title`),
    problem: t(`items.${i}.problem`),
    solution: t(`items.${i}.solution`),
    tech: t.raw(`items.${i}.tech`) as string[],
    result: t(`items.${i}.result`),
    image: caseImages[i],
    alt: t(`items.${i}.title`),
  }))

  return (
    <section id="case-studies" className="r-sec r-dark r-on-dark">
      <div className="r-wrap">
        <SectionTitle title={t('title')}>
          {t('subtitle')} <span className="r-sample">{tCommon('sample')}</span>
        </SectionTitle>
        <CaseViewer
          items={items}
          labels={{
            problem: t('problem'),
            solution: t('solution'),
            tech: t('tech'),
            sample: tCommon('sample'),
            close: t('close'),
            prev: t('prev'),
            next: t('next'),
            viewerLabel: t('viewerLabel'),
          }}
        />
        <p className="r-hint">{t('hint')}</p>
      </div>
    </section>
  )
}
