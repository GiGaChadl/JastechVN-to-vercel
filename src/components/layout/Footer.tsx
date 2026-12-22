import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { Icon } from '@/components/retro/icons'

interface FooterProps {
  locale: string
}

export function Footer({ locale }: FooterProps) {
  const tFooter = useTranslations('footer')
  const tNav = useTranslations('nav')
  const tCommon = useTranslations('common')
  const currentYear = new Date().getFullYear()

  const links = [
    { href: `/${locale}#services`, label: tNav('services') },
    { href: `/${locale}#case-studies`, label: tNav('caseStudies') },
    { href: `/${locale}/about#why-jastech`, label: tNav('whyJastech') },
    { href: `/${locale}/capabilities#process`, label: tNav('process') },
    { href: `/${locale}/capabilities#insights`, label: tNav('insights') },
    { href: `/${locale}/contact`, label: tNav('contact') },
  ]

  return (
    <footer className="r-footer">
      <div className="r-wrap">
        <div className="r-foot">
          <div>
            <span className="r-oval">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/logo_Jastech.jpg" alt="JASTECH" width={84} height={28} />
            </span>
            <p>{tFooter('desc')}</p>
          </div>

          <div>
            <h3>{tFooter('linksTitle')}</h3>
            <ul>
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>{tFooter('contactTitle')}</h3>
            <ul>
              <li>
                <Icon name="pin" />
                <span>{tFooter('address')}</span>
              </li>
              <li>
                <Icon name="mail" />
                <a href={`mailto:${tFooter('email')}`}>{tFooter('email')}</a>
              </li>
              <li>
                <Icon name="clock" />
                <span>Tokyo GMT+9 / Vietnam GMT+7</span>
              </li>
            </ul>
          </div>

          <div>
            <h3>Language / 言語</h3>
            <ul className="r-langs">
              <li>
                <Link href="/ja" lang="ja" aria-current={locale === 'ja'}>
                  日本語
                </Link>
              </li>
              <li>
                <Link href="/en" lang="en" aria-current={locale === 'en'}>
                  English
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="r-copy">
          <span>{tFooter('copyright', { year: currentYear })}</span>
          <span>{tCommon('privacy')}</span>
        </div>
      </div>
    </footer>
  )
}
