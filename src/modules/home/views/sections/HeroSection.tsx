import { MapPinIcon } from 'lucide-react'
import AppButton from 'src/core/components/Buttons/AppButton.tsx'
import ExternalLink from 'src/core/components/Buttons/ExternalLink.tsx'
import ArchMarks from 'src/core/components/Decor/ArchMarks.tsx'
import FloatingTeeth from 'src/core/components/Decor/FloatingTeeth.tsx'
import AppImage from 'src/core/components/Images/AppImage.tsx'
import { clinic } from 'src/data/clinic.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useHeroAnimation from 'src/modules/home/hooks/useHeroAnimation.ts'

const TEETH = [
  { className: 'top-[16%] left-[46%] w-16 text-accent/35 max-lg:hidden', rotation: 18, parallax: 160 },
  { className: 'bottom-[8%] left-[3%] w-24 text-accent/20 max-lg:hidden', rotation: -22, parallax: -140 },
  { className: 'top-[20%] right-[2%] w-20 text-accent/30', rotation: -14, parallax: 120 }
]

/** Exactly one screen high, with the floating header on top of it. It only grows when the text does not fit. */
const HeroSection = () => {
  const { t, to, locale } = useLocale()
  const ref = useHeroAnimation()

  return (
    <section ref={ref} id='home' className='relative flex min-h-dvh overflow-hidden'>
      {/* Fades out at the bottom, so the next section starts without an edge. */}
      <div aria-hidden='true' className='absolute inset-0 mask-b-from-60%'>
        <div className='hero-aurora aurora -top-1/4 -right-1/6 size-[60vmax] bg-[#7fd1c4] opacity-50 dark:bg-[#1f7a73] dark:opacity-45' />
        <div className='hero-aurora aurora -bottom-1/3 -left-1/6 size-[50vmax] bg-[#94cfe8] opacity-55 dark:bg-[#145a75] dark:opacity-45' />
        <div className='hero-aurora aurora top-1/4 left-1/3 size-[30vmax] bg-[#d3f3e3] opacity-80 dark:bg-[#17605a] dark:opacity-30' />
      </div>
      <FloatingTeeth teeth={TEETH} />

      <div className='container-page relative grid grid-rows-[auto_minmax(8rem,1fr)] gap-6 pt-(--header-space) pb-6 lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)] lg:gap-8 lg:pt-[calc(var(--header-space)+12px)] lg:pb-10'>
        <div className='hero-content max-lg:pt-3 lg:col-span-7 lg:self-center lg:pr-6'>
          <h1 className='text-[min(var(--text-hero),9dvh)] leading-(--text-hero--line-height) text-gradient'>
            {t.hero.titleLines.map(line => (
              <span key={line} className='hero-title-line block'>{line} </span>
            ))}
          </h1>
          <p className='hero-description mt-4 max-w-130 text-lead text-ink-muted lg:mt-7'>{t.hero.description}</p>

          <div className='hero-actions mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-9'>
            <AppButton href={to('/#appointment')}>{t.actions.book}</AppButton>
            <AppButton href={to('/#services')} variant='secondary'>{t.actions.exploreServices}</AppButton>
          </div>

          <div className='hero-detail mt-6 max-lg:hidden'>
            <ExternalLink
              href={clinic.directionsUrl}
              className='inline-flex min-h-11 items-center gap-2.5 text-button font-medium text-ink-muted transition-colors hover:text-primary'
            >
              <MapPinIcon size={18} strokeWidth={1.8} className='shrink-0 text-primary' />
              {clinic.addressShort[locale]}
            </ExternalLink>
          </div>
        </div>

        <div className='hero-photos relative min-h-0 lg:col-span-5'>
          <ArchMarks className='hero-detail absolute -top-6 -left-16 hidden w-80 text-accent/60 lg:block' />
          <div className='hero-image image-frame absolute inset-0 rounded-2xl shadow-hover'>
            <AppImage image='hero' sizes='(min-width: 1360px) 520px, (min-width: 1024px) 40vw, 100vw' isPriority />
          </div>
          <div className='hero-photo-small absolute bottom-10 -left-20 hidden w-60 lg:block'>
            <div className='hero-image image-frame aspect-4/3 rounded-xl border-4 border-white/70 shadow-hover dark:border-white/15'>
              <AppImage image='smile' sizes='240px' />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
