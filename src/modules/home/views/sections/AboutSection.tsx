import SectionHeading from 'src/core/components/Typography/SectionHeading.tsx'
import FloatingTeeth from 'src/core/components/Decor/FloatingTeeth.tsx'
import AppImage from 'src/core/components/Images/AppImage.tsx'
import useLocale from 'src/hooks/useLocale.ts'

const TEETH = [
  { className: 'top-[6%] left-[40%] w-20 text-accent/25', rotation: 24, parallax: -180 },
  { className: 'bottom-[4%] left-[2%] w-28 text-accent/15 max-lg:hidden', rotation: -16, parallax: 120 }
]

const AboutSection = () => {
  const { t } = useLocale()

  return (
    <section id='about' aria-labelledby='about-title' className='section-y relative'>
      <FloatingTeeth teeth={TEETH} />
      <div className='container-page relative grid items-center gap-12 lg:grid-cols-12 lg:gap-8'>
        <div className='lg:col-span-5 lg:pr-8'>
          <SectionHeading id='about-title' title={t.about.title} />
          <p data-reveal='left' className='mt-8 text-lead text-ink'>{t.about.lead}</p>
          <p data-reveal='left' className='mt-5 text-ink-muted'>{t.about.text}</p>
        </div>

        {/* Bleeds past the container on wide screens, so the photo leads the composition. */}
        <div data-reveal-image data-parallax-image className='image-frame shadow-hover aspect-5/4 rounded-2xl lg:col-span-7 lg:-mr-10 xl:aspect-4/3 2xl:-mr-24'>
          <AppImage image='interior' sizes='(min-width: 1024px) 60vw, 100vw' />
        </div>
      </div>
    </section>
  )
}

export default AboutSection
