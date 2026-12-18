import { Link } from 'react-router-dom'
import ExternalLink from 'src/core/components/Buttons/ExternalLink.tsx'
import StockPhotoNote from 'src/core/components/Decor/StockPhotoNote.tsx'
import StackedLogo from 'src/core/components/Logos/StackedLogo.tsx'
import { clinic } from 'src/data/clinic.ts'
import { services } from 'src/data/services.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useScrollReveal from 'src/hooks/useScrollReveal.ts'

const LINK = 'inline-flex min-h-11 items-center py-1 text-button text-white/75 transition-colors hover:text-white md:min-h-9'
const TITLE = 'mb-3 font-heading text-button font-semibold text-white'

const AppFooter = () => {
  const { t, to, locale } = useLocale()
  const ref = useScrollReveal<HTMLElement>()

  const navItems = [
    { label: t.nav.about, path: to('/#about') },
    { label: t.nav.services, path: to('/#services') },
    { label: t.nav.approach, path: to('/#approach') },
    { label: t.nav.contact, path: to('/#contact') }
  ]

  return (
    <footer ref={ref} className='on-dark relative overflow-hidden bg-(image:--gradient-footer) text-white'>
      <div aria-hidden='true' className='aurora -right-40 -bottom-60 size-160 bg-[#2f8079] opacity-35' />
      <div className='container-page relative pt-16 pb-8 md:pt-20'>
        <div data-reveal-group className='grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8'>
          <div className='lg:col-span-3'>
            <StackedLogo className='text-white' />
            <p className='mt-5 max-w-60 text-button leading-relaxed text-white/75'>{t.footer.tagline}</p>
          </div>

          <nav aria-labelledby='footer-nav' className='lg:col-span-2'>
            <h2 id='footer-nav' className={`${TITLE} tracking-normal`}>{t.footer.navigation}</h2>
            <ul>
              {navItems.map(({ label, path }) => (
                <li key={path}><Link to={path} className={LINK}>{label}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby='footer-services' className='md:col-span-2 lg:col-span-4'>
            <h2 id='footer-services' className={`${TITLE} tracking-normal`}>{t.footer.services}</h2>
            <ul className='grid gap-x-6 sm:grid-cols-2'>
              {services.map(({ slug, title }) => (
                <li key={slug}><Link to={to(`/services/${slug}`)} className={LINK}>{title[locale]}</Link></li>
              ))}
            </ul>
          </nav>

          <div className='md:col-span-2 lg:col-span-3'>
            <h2 className={`${TITLE} tracking-normal`}>{t.footer.contact}</h2>
            <a href={clinic.phoneHref} className={LINK}>{clinic.phone}</a>
            <address className='py-1.5 text-button leading-relaxed not-italic text-white/75'>{clinic.address[locale]}</address>
            <div className='flex gap-6'>
              <ExternalLink href={clinic.facebookUrl} className={LINK}>Facebook</ExternalLink>
              <ExternalLink href={clinic.googleMapsUrl} className={LINK}>Google Maps</ExternalLink>
            </div>
          </div>
        </div>

        {clinic.isDemo && (
          <p className='mt-14 rounded-md border border-secondary/30 bg-white/5 px-5 py-3 text-center text-button font-medium text-secondary'>{t.footer.demo}</p>
        )}

        <div className='mt-8 flex flex-col gap-2 border-t border-white/15 pt-6 pr-20 text-caption text-white/70 md:flex-row md:justify-between md:gap-8'>
          <div>
            <p>© {new Date().getFullYear()} {clinic.name}. {t.footer.rights}</p>
            <p className='mt-1'>{t.footer.madeBy}</p>
          </div>
          <StockPhotoNote />
        </div>
      </div>
    </footer>
  )
}

export default AppFooter
