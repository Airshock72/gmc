import { ArrowLeftIcon, PhoneIcon } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import AppButton from 'src/core/components/Buttons/AppButton.tsx'
import FloatingTeeth from 'src/core/components/Decor/FloatingTeeth.tsx'
import AppImage from 'src/core/components/Images/AppImage.tsx'
import AnimatedTitle from 'src/core/components/Typography/AnimatedTitle.tsx'
import { getPageSeo } from 'src/core/seo'
import { clinic } from 'src/data/clinic.ts'
import { type Service, services } from 'src/data/services.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useScrollReveal from 'src/hooks/useScrollReveal.ts'
import useSeo from 'src/hooks/useSeo.ts'
import NotFoundPage from 'src/modules/notFound/views/IndexPage.tsx'
import ServiceCard from 'src/modules/services/views/items/ServiceCard.tsx'

const OTHER_SERVICES_COUNT = 3

const TEETH = [
  { className: 'top-[16%] left-[44%] w-16 text-accent/30 max-lg:hidden', rotation: 18, parallax: 140 },
  { className: 'bottom-[6%] left-[2%] w-24 text-accent/20', rotation: -20, parallax: -120 }
]

/** The next services in the list, wrapping around at the end. */
const getOtherServices = (slug: string): Array<Service> => {
  const index = services.findIndex(service => service.slug === slug)
  return Array.from({ length: OTHER_SERVICES_COUNT }, (_, offset) => services[(index + offset + 1) % services.length])
}

const ServiceDetails = ({ service }: { service: Service }) => {
  const { t, to, locale } = useLocale()
  const ref = useScrollReveal<HTMLDivElement>()
  const { slug, image, title, intro, treatments } = service
  useSeo(getPageSeo(`/services/${slug}`, locale))

  return (
    <div ref={ref}>
      <section className='relative'>
        <FloatingTeeth teeth={TEETH} />
        <div className='container-page relative grid items-center gap-10 pt-[calc(var(--header-space)+16px)] pb-18 lg:min-h-dvh lg:grid-cols-12 lg:gap-8 lg:pb-16'>
          <div data-reveal-group className='lg:col-span-6 lg:pr-8'>
            <div>
              <Link to={to('/#services')} className='arrow-link'>
                <ArrowLeftIcon size={18} strokeWidth={1.8} />
                {t.actions.allServices}
              </Link>
            </div>
            <AnimatedTitle as='h1' text={title[locale]} className='mt-4 text-section text-gradient' />
            <p className='mt-6 text-lead text-ink-muted'>{intro[locale]}</p>
            <div className='mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap'>
              <AppButton href={to('/#appointment')} state={{ service: slug }}>{t.actions.book}</AppButton>
              <AppButton href={clinic.phoneHref} variant='secondary'>
                <PhoneIcon size={18} strokeWidth={1.8} />
                {clinic.phone}
              </AppButton>
            </div>
          </div>
          <div data-reveal-image data-parallax-image className='image-frame aspect-3/2 rounded-2xl shadow-hover lg:col-span-6 lg:aspect-5/4'>
            <AppImage image={image} sizes='(min-width: 1360px) 630px, (min-width: 1024px) 50vw, 100vw' isPriority />
          </div>
        </div>
      </section>

      <section aria-labelledby='treatments-title' className='bg-(image:--gradient-section) py-18 lg:py-24'>
        <div className='container-page grid gap-8 lg:grid-cols-12'>
          <AnimatedTitle id='treatments-title' text={t.services.treatmentsTitle} className='text-section text-gradient lg:col-span-4' />
          <div className='lg:col-span-8'>
            <dl data-reveal-group className='divide-y divide-line border-y border-line'>
              {treatments.map(({ name, text }) => (
                <div key={name.en} className='grid gap-2 py-6 md:grid-cols-2 md:gap-8'>
                  <dt className='font-heading text-card font-semibold text-heading'>{name[locale]}</dt>
                  <dd className='text-ink-muted'>{text[locale]}</dd>
                </div>
              ))}
            </dl>
            <p data-reveal className='mt-6 text-button leading-relaxed text-ink-muted'>{t.services.availability} {t.services.disclaimer}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby='other-title' className='section-y'>
        <div className='container-page'>
          <AnimatedTitle id='other-title' text={t.services.otherTitle} />
          <div data-reveal-group className='mt-10 grid gap-5 lg:grid-cols-3'>
            {getOtherServices(slug).map(other => <ServiceCard key={other.slug} service={other} />)}
          </div>
        </div>
      </section>

      <section aria-labelledby='question-title' className='on-dark bg-(image:--gradient-brand) text-white'>
        <div className='container-page flex flex-col gap-8 py-16 lg:flex-row lg:items-center lg:justify-between'>
          <div>
            <AnimatedTitle id='question-title' text={t.services.ctaTitle} className='text-section text-white' />
            <p data-reveal className='mt-3 text-lead text-white/80'>{t.services.ctaText}</p>
          </div>
          <div data-reveal='right' className='shrink-0'>
            <AppButton href={clinic.phoneHref} variant='accent' className='max-sm:w-full'>
              <PhoneIcon size={18} strokeWidth={1.8} />
              {t.actions.call}
            </AppButton>
          </div>
        </div>
      </section>
    </div>
  )
}

const ViewService = () => {
  const { slug } = useParams()
  const service = services.find(item => item.slug === slug)

  if (!service) return <NotFoundPage />

  // The key restarts the reveal animations when moving from one service to another.
  return <ServiceDetails key={service.slug} service={service} />
}

export default ViewService
