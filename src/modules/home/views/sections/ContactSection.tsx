import { ArrowUpRightIcon } from 'lucide-react'
import AppButton from 'src/core/components/Buttons/AppButton.tsx'
import ExternalLink from 'src/core/components/Buttons/ExternalLink.tsx'
import SectionHeading from 'src/core/components/Typography/SectionHeading.tsx'
import { clinic } from 'src/data/clinic.ts'
import useLocale from 'src/hooks/useLocale.ts'

const ContactSection = () => {
  const { t, locale } = useLocale()

  const details = [
    { label: t.trust.address, value: <address className='not-italic'>{clinic.address[locale]}</address> },
    { label: t.trust.phone, value: <a href={clinic.phoneHref} className='hover:underline'>{clinic.phone}</a> },
    { label: t.trust.hours, value: clinic.openingHours[locale] }
  ]

  return (
    <section id='contact' aria-labelledby='contact-title' className='section-y'>
      <div className='container-page grid gap-12 lg:grid-cols-12 lg:gap-8'>
        <div className='flex flex-col lg:col-span-5 lg:pr-8'>
          <SectionHeading id='contact-title' title={t.contact.title} />

          <dl data-reveal-group className='mt-8 divide-y divide-line border-y border-line'>
            {details.map(({ label, value }) => (
              <div key={label} className='py-5'>
                <dt className='text-caption font-medium text-ink-muted'>{label}</dt>
                <dd className='mt-1 text-lead font-medium text-heading'>{value}</dd>
              </div>
            ))}
          </dl>

          <div data-reveal className='mt-8 flex flex-col gap-x-6 gap-y-3 sm:flex-row sm:items-center'>
            <AppButton href={clinic.directionsUrl}>{t.actions.directions}</AppButton>
            <ExternalLink href={clinic.googleMapsUrl} className='arrow-link justify-center'>
              {t.contact.openMap}
              <ArrowUpRightIcon size={18} strokeWidth={1.8} className='arrow-icon' />
            </ExternalLink>
          </div>
        </div>

        <div data-reveal='scale' className='h-90 overflow-hidden rounded-2xl bg-primary-light shadow-hover md:h-120 lg:col-span-7 lg:h-auto lg:min-h-130'>
          {/* Keyed, because changing src in place would add a browser history entry on language switch. */}
          <iframe
            key={locale}
            src={`${clinic.mapEmbedUrl}&hl=${locale}`}
            title={t.contact.mapTitle}
            loading='lazy'
            referrerPolicy='no-referrer-when-downgrade'
            className='size-full border-0 dark:invert-90 dark:hue-rotate-180'
          />
        </div>
      </div>
    </section>
  )
}

export default ContactSection
