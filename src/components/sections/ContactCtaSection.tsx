'use client'

import { useRef } from 'react'
import { useTranslations } from 'next-intl'
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3'
import { toast } from '@/components/motion/animated-toast-stack'
import { SendButton } from '@/components/motion/send-button'
import { Icon, NightSky } from '@/components/retro/icons'

/* Closing section: a launch console on a night sky. */
export function ContactCtaSection({ headingLevel = 'h2' }: { headingLevel?: 'h1' | 'h2' }) {
  const t = useTranslations('home.contactCta')
  const tServices = useTranslations('home.services')
  const { executeRecaptcha } = useGoogleReCaptcha()
  const formRef = useRef<HTMLFormElement>(null)

  const Heading = headingLevel
  const services = [0, 1, 2].map((i) => tServices(`items.${i}.title`))

  const fail = (): never => {
    toast.error(t('notification.error.message'), {
      description: t('notification.error.description'),
    })
    throw new Error('contact submit failed')
  }

  /* Runs inside SendButton: resolve → "sent" state, throw → back to idle. */
  async function submit() {
    const form = formRef.current
    if (!form) return
    if (!executeRecaptcha) return fail()

    let response: Response
    try {
      const captchaToken = await executeRecaptcha('contact_form_submit')
      const formData = new FormData(form)
      const service = formData.get('service')
      const inquiry = String(formData.get('inquiry') ?? '')

      response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          company: formData.get('company'),
          name: formData.get('name'),
          email: formData.get('email'),
          inquiry: service ? `【${t('serviceType')}】${service}\n\n${inquiry}` : inquiry,
          captchaToken,
        }),
      })
    } catch {
      return fail()
    }
    if (!response.ok) return fail()

    form.reset()
    toast.success(t('notification.success.message'), {
      description: t('notification.success.description'),
    })
  }

  return (
    <>
      <section id="contact" className="r-sec r-launch r-on-dark">
        <NightSky />
        <div className="r-wrap r-launch-in">
          <div className="r-launch-copy">
            <Heading>{t('title')}</Heading>
            <p>{t('subtitle')}</p>
            <ul className="r-assure">
              <li>
                <Icon name="shield" />
                {t('nda')}
              </li>
            </ul>
          </div>

          <form ref={formRef} className="r-console" onSubmit={(e) => e.preventDefault()}>
            <fieldset className="r-switches">
              <legend>{t('serviceLegend')}</legend>
              {services.map((label, i) => (
                <label key={label} className="r-sw">
                  <input type="radio" name="service" value={label} defaultChecked={i === 0} />
                  <span>
                    <span className="r-tog" aria-hidden="true" />
                    {label}
                  </span>
                </label>
              ))}
            </fieldset>

            <div className="r-fields">
              <div className="r-fld">
                <label htmlFor="cf-company">{t('companyLabel')}</label>
                <input id="cf-company" name="company" required autoComplete="organization" placeholder={t('companyPlaceholder')} />
              </div>
              <div className="r-fld">
                <label htmlFor="cf-name">{t('nameLabel')}</label>
                <input id="cf-name" name="name" required autoComplete="name" placeholder={t('namePlaceholder')} />
              </div>
            </div>
            <div className="r-fld">
              <label htmlFor="cf-email">{t('emailLabel')}</label>
              <input id="cf-email" name="email" type="email" required autoComplete="email" placeholder={t('emailPlaceholder')} />
            </div>
            <div className="r-fld">
              <label htmlFor="cf-inquiry">{t('inquiryLabel')}</label>
              <textarea id="cf-inquiry" name="inquiry" rows={3} required placeholder={t('inquiryPlaceholder')} />
            </div>

            <SendButton
              className="r-send"
              labels={{ send: t('submit'), sending: t('sending'), sent: t('sent') }}
              onClick={(e) => {
                if (!formRef.current?.reportValidity()) e.preventDefault()
              }}
              onSend={submit}
            />
            <small>{t('note')}</small>
          </form>
        </div>
      </section>
    </>
  )
}
