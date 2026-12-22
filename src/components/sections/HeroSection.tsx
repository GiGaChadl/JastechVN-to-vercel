import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { Spark } from '@/components/retro/icons'
import { Term } from '@/components/retro/term'
import { ExpandingArrowLink } from '@/components/retro/expanding-arrow-link'

interface HeroSectionProps {
  locale: string
}

export function HeroSection({ locale }: HeroSectionProps) {
  const t = useTranslations('home.hero')

  return (
    <section className="r-hero">
      <Spark style={{ width: 46, left: '46%', top: 40 }} />
      <Spark style={{ width: 22, left: '4%', top: '70%', color: 'var(--r-teal)' }} />

      <div className="r-wrap r-hero-grid">
        <div>
          <h1>
            {t.rich('headline', {
              t: (chunks) => <span className="t">{chunks}</span>,
              wbr: () => <wbr />,
            })}
          </h1>
          <p className="r-lede">
            {t.rich('description', {
              term: (chunks) => <Term tip={t('brseTip')}>{chunks}</Term>,
            })}
          </p>
          <div className="r-ctas">
            <ExpandingArrowLink
              href={`/${locale}/contact`}
              className="r-xcta"
              accentClassName="r-xcta-accent"
              labelClassName="r-xcta-label"
            >
              {t('ctaPrimary')}
            </ExpandingArrowLink>
            <Link className="r-txt" href={`/${locale}#case-studies`}>
              {t('ctaSecondary')}
            </Link>
          </div>
        </div>

        <div className="r-tv" role="img" aria-label={t('tvAria')}>
          <div className="r-tv-in">
            <div className="r-screen">
              <svg viewBox="0 0 400 310" aria-hidden="true">
                <g fill="none" stroke="#8fc9c4" strokeWidth="1.5" opacity=".55">
                  <ellipse cx="200" cy="150" rx="170" ry="62" />
                  <ellipse cx="200" cy="150" rx="170" ry="62" transform="rotate(28 200 150)" />
                  <ellipse cx="200" cy="150" rx="170" ry="62" transform="rotate(-28 200 150)" />
                </g>
                <circle cx="200" cy="150" r="40" fill="#fbf6e9" />
                <g fill="none" stroke="#16233f" strokeWidth="2">
                  <ellipse cx="200" cy="150" rx="40" ry="16" />
                  <ellipse cx="200" cy="150" rx="18" ry="40" />
                  <line x1="160" y1="150" x2="240" y2="150" />
                </g>
                <circle cx="62" cy="120" r="9" fill="#f0b43c" />
                <circle cx="342" cy="186" r="9" fill="#e45d27" />
                <path
                  d="M62 120 Q200 30 342 186"
                  fill="none"
                  stroke="#f0b43c"
                  strokeWidth="2.5"
                  strokeDasharray="3 8"
                  strokeLinecap="round"
                />
                <g
                  fontFamily="var(--font-space), sans-serif"
                  fontSize="13"
                  fill="#fff"
                  letterSpacing="2"
                >
                  <text x="34" y="104">TOKYO</text>
                  <text x="306" y="216">HANOI</text>
                </g>
              </svg>
              <div className="r-on-air r-lbl">
                <i />
                {t('tvOnAir')}
              </div>
              <div className="r-caption">
                <span className="r-lbl" style={{ color: 'var(--r-teal-lt)' }}>
                  Channel BrSE
                </span>
                <b>{t('tvCaption')}</b>
              </div>
            </div>
            <div className="r-knobs" aria-hidden="true">
              <span className="r-knob" style={{ ['--r' as string]: '40deg' }} />
              <span className="r-lbl">Web</span>
              <span className="r-knob" style={{ ['--r' as string]: '-30deg' }} />
              <span className="r-lbl">Mobile</span>
              <div className="r-speaker">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
