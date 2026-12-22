'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { Icon } from '@/components/retro/icons'
import { SharedLayoutBg } from '@/components/motion/shared-layout-bg'
import { Drawer } from '@/components/motion/drawer'
import {
  MorphPopover,
  MorphPopoverContent,
  MorphPopoverTrigger,
} from '@/components/motion/popover-morph'

interface HeaderProps {
  locale: string
}

export function Header({ locale }: HeaderProps) {
  const [open, setOpen] = useState(false)
  const [quickOpen, setQuickOpen] = useState(false)
  const pathname = usePathname() || `/${locale}`
  const tNav = useTranslations('nav')
  const tQuick = useTranslations('nav.quick')
  const tFooter = useTranslations('footer')
  const tCta = useTranslations('home.contactCta')

  useEffect(() => {
    setOpen(false)
    setQuickOpen(false)
  }, [pathname])

  const navLinks = [
    { href: `/${locale}#services`, label: tNav('services') },
    { href: `/${locale}#case-studies`, label: tNav('caseStudies') },
    { href: `/${locale}/capabilities`, label: tNav('capabilities') },
    { href: `/${locale}/about`, label: tNav('about') },
  ]

  const targetLocale = locale === 'ja' ? 'en' : 'ja'
  const switchHref = pathname.replace(/^\/(ja|en)(?=\/|$)/, `/${targetLocale}`)
  const email = tFooter('email')

  return (
    <header className="r-header">
      <div className="r-wrap r-bar">
        <Link href={`/${locale}`} className="r-brand" aria-label="JASTECH">
          <span className="r-oval">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo_Jastech.jpg" alt="JAS" width={78} height={26} />
          </span>
          <b>JASTECH</b>
        </Link>

        <nav className="r-menu" aria-label="Main">
          <SharedLayoutBg
            className="w-auto flex-row gap-[26px] max-[1100px]:gap-[18px]"
            inset={12}
            pillClassName="rounded-full bg-[rgba(240,180,60,.38)]"
          >
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </SharedLayoutBg>
        </nav>

        <Link
          href={switchHref}
          className="r-lang"
          hrefLang={targetLocale}
          lang={targetLocale}
        >
          <Icon name="lang" />
          {targetLocale === 'en' ? 'EN' : 'JA'}
        </Link>

        <MorphPopover open={quickOpen} onOpenChange={setQuickOpen} className="r-quick">
          <MorphPopoverTrigger>
            <button type="button" className="r-pill">
              {tNav('contact')}
            </button>
          </MorphPopoverTrigger>
          <MorphPopoverContent align="end" sideOffset={12} radius={24} className="r-quick-panel">
            <p className="r-quick-ttl">{tQuick('title')}</p>
            <a className="r-quick-row" href={`mailto:${email}`}>
              <Icon name="mail" />
              <span>
                <small>{tQuick('mail')}</small>
                {email}
              </span>
            </a>
            <div className="r-quick-row">
              <Icon name="clock" />
              <span>
                <small>{tQuick('reply')}</small>
                {tCta('note')}
              </span>
            </div>
            <div className="r-quick-row">
              <Icon name="shield" />
              <span>{tCta('nda')}</span>
            </div>
            <Link
              href={`/${locale}/contact`}
              className="r-pill r-quick-go"
              onClick={() => setQuickOpen(false)}
            >
              {tQuick('form')}
              <Icon name="arrow" />
            </Link>
          </MorphPopoverContent>
        </MorphPopover>

        <button
          type="button"
          className="r-burger"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="r-drawer"
          aria-label={tQuick('openMenu')}
        >
          <Icon name="menu" />
        </button>
      </div>

      <Drawer
        open={open}
        onOpenChange={setOpen}
        side="right"
        ariaLabel={tQuick('menu')}
        labels={{ close: tQuick('closeMenu') }}
        className="r-mdrawer"
        backdropClassName="bg-[rgba(22,35,63,.5)] backdrop-blur-none"
      >
        <div id="r-drawer" className="r-mdrawer-in">
          <div className="r-mdrawer-head">
            <b>JASTECH</b>
            <button
              type="button"
              className="r-burger"
              onClick={() => setOpen(false)}
              aria-label={tQuick('closeMenu')}
            >
              <Icon name="x" />
            </button>
          </div>
          <nav aria-label="Mobile">
            {navLinks.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link href={switchHref} hrefLang={targetLocale} lang={targetLocale}>
              <Icon name="lang" />
              {targetLocale === 'en' ? 'English' : '日本語'}
            </Link>
          </nav>
          <Link href={`/${locale}/contact`} className="r-pill" onClick={() => setOpen(false)}>
            {tNav('contact')}
            <Icon name="arrow" />
          </Link>
        </div>
      </Drawer>
    </header>
  )
}
