import AppButton from 'src/core/components/Buttons/AppButton.tsx'
import ArchMarks from 'src/core/components/Decor/ArchMarks.tsx'
import AnimatedTitle from 'src/core/components/Typography/AnimatedTitle.tsx'
import useLocale from 'src/hooks/useLocale.ts'
import useScrollReveal from 'src/hooks/useScrollReveal.ts'
import useSeo from 'src/hooks/useSeo.ts'

const IndexPage = () => {
  const { t, to } = useLocale()
  const ref = useScrollReveal<HTMLElement>()
  useSeo({ title: `${t.notFound.title} | ${t.seo.brand}`, description: t.notFound.text, noIndex: true })

  return (
    <section ref={ref} className='container-page flex min-h-dvh flex-col items-center justify-center pt-(--header-space) pb-16 text-center'>
      <div data-reveal='scale' className='relative flex w-full max-w-90 justify-center'>
        <ArchMarks className='w-full text-accent' />
        <p aria-hidden='true' className='absolute bottom-4 font-heading text-7xl font-bold text-primary'>404</p>
      </div>
      <AnimatedTitle as='h1' text={t.notFound.title} className='mt-10 text-section text-gradient' />
      <p data-reveal className='mt-4 mb-9 text-lead text-ink-muted'>{t.notFound.text}</p>
      <div data-reveal><AppButton href={to('/')}>{t.actions.backHome}</AppButton></div>
    </section>
  )
}

export default IndexPage
