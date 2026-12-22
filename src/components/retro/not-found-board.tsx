'use client'

import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { SplitFlap } from '@/components/motion/split-flap'
import { TextReveal } from '@/components/motion/text-reveal'
import { Icon, NightSky } from '@/components/retro/icons'

/* 404 as a broadcast "signal lost" card: the board flips to 404, then the
   caption types in. Built from beui's split-flap + text-reveal. */
const TILE =
  'h-[1.45em] w-[0.95em] rounded-[0.1em] bg-[var(--r-paper)] text-[var(--r-navy)] shadow-[0_4px_8px_rgba(0,0,0,.35)]'

export function NotFoundBoard() {
  const t = useTranslations('notFound')
  const locale = useLocale()

  return (
    <section className="r-sec r-404 r-on-dark">
      <NightSky />
      <div className="r-wrap r-404-in">
        <SplitFlap value="404" initialValue="   " length={3} align="center" delay={0.2} stagger={0.12} maxFlips={14} className="r-404-flap" tileClassName={TILE} />
        <TextReveal as="p" split="char" text="SIGNAL LOST" delay={0.9} stagger={0.03} blur={6} yOffset={0} className="r-404-sig" />
        <h1>{t('title')}</h1>
        <p>{t('description')}</p>
        <div className="r-ctas">
          <Link className="r-pill" href={`/${locale}`}>
            {t('home')}
            <Icon name="arrow" />
          </Link>
          <Link className="r-txt" href={`/${locale}/contact`}>
            {t('contact')}
          </Link>
        </div>
      </div>
    </section>
  )
}
