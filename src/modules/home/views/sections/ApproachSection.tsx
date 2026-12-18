import { HeartPulseIcon, LayersIcon, type LucideIcon, MapPinIcon, SmileIcon } from 'lucide-react'
import ArchMarks from 'src/core/components/Decor/ArchMarks.tsx'
import AnimatedTitle from 'src/core/components/Typography/AnimatedTitle.tsx'
import useLocale from 'src/hooks/useLocale.ts'

/** Same order as t.approach.items. */
const ICONS: Array<LucideIcon> = [HeartPulseIcon, LayersIcon, MapPinIcon, SmileIcon]

const ApproachSection = () => {
  const { t } = useLocale()

  return (
    <section id='approach' aria-labelledby='approach-title' className='section-y'>
      <div className='container-page grid gap-5 lg:grid-cols-12'>
        <div data-reveal='left' className='relative flex min-h-90 flex-col justify-end overflow-hidden rounded-2xl bg-(image:--gradient-brand) p-8 shadow-hover md:p-12 lg:col-span-5 lg:p-8 xl:p-12'>
          <ArchMarks className='absolute -top-6 -right-16 w-90 text-secondary/35' />
          <AnimatedTitle id='approach-title' text={t.approach.title} className='relative text-section text-white' />
          <p className='relative mt-5 text-lead text-white/80'>{t.approach.text}</p>
        </div>

        <ul data-reveal-group className='grid gap-5 sm:grid-cols-2 lg:col-span-7'>
          {t.approach.items.map(({ title, text }, index) => {
            const Icon = ICONS[index]
            return (
              <li key={title} data-tilt className='card-surface group flex flex-col rounded-xl p-7 md:p-8'>
                <span aria-hidden='true' className='icon-badge'><Icon size={26} strokeWidth={1.7} /></span>
                <h3 className='mt-8 text-card lg:mt-auto lg:pt-12'>{title}</h3>
                <p className='mt-3 text-ink-muted'>{text}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default ApproachSection
