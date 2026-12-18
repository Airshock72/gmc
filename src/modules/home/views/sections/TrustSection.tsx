import type { ReactNode } from 'react'
import { ClockIcon, type LucideIcon, MapPinIcon, PhoneIcon, StarIcon } from 'lucide-react'
import ExternalLink from 'src/core/components/Buttons/ExternalLink.tsx'
import { format } from 'src/core/i18n'
import { clinic } from 'src/data/clinic.ts'
import useLocale from 'src/hooks/useLocale.ts'

interface Fact {
  icon: LucideIcon
  label: string
  value: ReactNode
}

const LINK = 'underline decoration-primary/25 underline-offset-4 transition-colors hover:decoration-primary'

const TrustSection = () => {
  const { t, locale } = useLocale()
  const { rating, openingHours } = clinic

  const ratingText = rating.isVerified
    ? format(t.trust.ratingText, { value: rating.value, count: rating.count })
    : t.trust.ratingUnknown

  const facts: Array<Fact> = [
    {
      icon: MapPinIcon,
      label: t.trust.address,
      value: <ExternalLink href={clinic.directionsUrl} className={LINK}>{clinic.addressShort[locale]}</ExternalLink>
    },
    {
      icon: PhoneIcon,
      label: t.trust.phone,
      value: <a href={clinic.phoneHref} className={`${LINK} whitespace-nowrap`}>{clinic.phone}</a>
    },
    {
      icon: ClockIcon,
      label: t.trust.hours,
      value: openingHours[locale]
    },
    {
      icon: StarIcon,
      label: t.trust.rating,
      value: <ExternalLink href={clinic.googleMapsUrl} className={LINK}>{ratingText}</ExternalLink>
    }
  ]

  return (
    <section aria-label={t.trust.title} className='container-page relative pt-5 md:pt-10'>
      <dl data-reveal-group className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        {facts.map(({ icon: Icon, label, value }) => (
          <div key={label} data-tilt className='card-surface group flex items-center gap-4 rounded-xl p-5'>
            <span aria-hidden='true' className='icon-badge'><Icon size={22} strokeWidth={1.8} /></span>
            <div className='min-w-0'>
              <dt className='text-caption font-medium text-ink-muted'>{label}</dt>
              <dd className='mt-0.5 font-medium leading-snug text-heading'>{value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default TrustSection
