'use client'

import { useTranslations } from 'next-intl'
import { BouncyAccordion } from '@/components/motion/bouncy-accordion'
import { SectionTitle } from '@/components/retro/icons'
import { Term } from '@/components/retro/term'

const IDS = ['scope', 'contract', 'nda', 'comms', 'timezone', 'reply'] as const

/* Frequently asked questions, answered only from facts stated elsewhere on the site. */
export function FaqSection() {
  const t = useTranslations('home.faq')

  const items = IDS.map((id) => ({
    id,
    title: t(`items.${id}.q`),
    description: t.rich(`items.${id}.a`, {
      ukeoi: (chunks) => <Term tip={t('terms.ukeoi')}>{chunks}</Term>,
      junin: (chunks) => <Term tip={t('terms.junin')}>{chunks}</Term>,
    }),
  }))

  return (
    <section id="faq" className="r-sec r-faq">
      <div className="r-wrap r-faq-grid">
        <SectionTitle title={t('title')}>{t('subtitle')}</SectionTitle>
        <BouncyAccordion
          items={items}
          defaultValue="scope"
          className="r-faq-list"
          classNames={{
            item: 'r-faq-item',
            trigger: 'r-faq-trigger',
            title: 'r-faq-q',
            chevron: 'r-faq-chev',
            description: 'r-faq-a',
          }}
        />
      </div>
    </section>
  )
}
