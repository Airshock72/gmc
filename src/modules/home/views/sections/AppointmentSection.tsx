import { PhoneIcon } from 'lucide-react'
import AppButton from 'src/core/components/Buttons/AppButton.tsx'
import ArchMarks from 'src/core/components/Decor/ArchMarks.tsx'
import FloatingTeeth from 'src/core/components/Decor/FloatingTeeth.tsx'
import AnimatedTitle from 'src/core/components/Typography/AnimatedTitle.tsx'
import { clinic } from 'src/data/clinic.ts'
import useLocale from 'src/hooks/useLocale.ts'
import AppointmentForm from 'src/modules/home/views/items/AppointmentForm.tsx'

const TEETH = [
  { className: 'top-[10%] left-[42%] w-20 text-secondary/20 max-lg:hidden', rotation: 20, parallax: -160 },
  { className: 'bottom-[12%] left-[30%] w-32 text-secondary/10 max-lg:hidden', rotation: -18, parallax: 140 }
]

const AppointmentSection = () => {
  const { t, locale } = useLocale()

  return (
    <section id='appointment' aria-labelledby='appointment-title' className='relative z-10 bg-(image:--gradient-brand) text-white'>
      <div aria-hidden='true' className='absolute inset-0 overflow-hidden'>
        <div className='aurora -top-1/4 right-0 size-160 bg-[#5fc2b4] opacity-35' />
        <ArchMarks className='absolute -bottom-16 -left-24 hidden w-120 text-secondary/25 lg:block' />
      </div>
      <FloatingTeeth teeth={TEETH} />
      <div className='container-page section-y relative grid gap-12 lg:grid-cols-12 lg:gap-8'>
        <div data-reveal='left' className='on-dark lg:col-span-6 lg:pr-8'>
          <AnimatedTitle id='appointment-title' text={t.appointment.title} className='text-section text-white' />
          <p className='mt-5 max-w-xl text-lead text-white/80'>{t.appointment.text}</p>

          <p className='mt-10 text-button text-white/80'>{t.appointment.orCall}</p>
          <a href={clinic.phoneHref} className='mt-1 inline-block font-heading text-[clamp(1.75rem,1.2rem+2vw,2.5rem)] font-semibold tracking-tight whitespace-nowrap text-secondary transition-colors hover:text-white'>
            {clinic.phone}
          </a>
          <p className='mt-1 text-button text-white/80'>{clinic.openingHours[locale]}</p>

          <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
            <AppButton href={clinic.phoneHref} variant='accent'>
              <PhoneIcon size={18} strokeWidth={1.8} />
              {t.actions.call}
            </AppButton>
            <AppButton href={clinic.directionsUrl} variant='ghost'>{t.actions.directions}</AppButton>
          </div>
        </div>

        <div data-reveal='right' className='lg:col-span-6'>
          <AppointmentForm />
        </div>
      </div>
    </section>
  )
}

export default AppointmentSection
