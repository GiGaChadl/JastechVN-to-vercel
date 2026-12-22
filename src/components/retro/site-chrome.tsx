'use client'

import { useTranslations } from 'next-intl'
import { Toaster } from '@/components/motion/animated-toast-stack'
import { BackToTop } from '@/components/motion/back-to-top'

/* Page-level motion chrome: the toast stack and the back-to-top dial. */
export function SiteChrome() {
  const t = useTranslations('common.chrome')

  return (
    <>
      <Toaster
        position="bottom-center"
        duration={6000}
        labels={{ dismiss: t('dismiss'), region: t('region') }}
        classNames={{
          surface: 'r-toast',
          title: 'text-[14px] font-bold',
          description: 'text-[13px] text-[var(--r-ink-2)]',
        }}
      />
      <BackToTop
        threshold={600}
        labels={{ backToTop: t('backToTop') }}
        className="r-totop"
      />
    </>
  )
}
