import { MenuIcon, PhoneIcon, XIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import AppButton from 'src/core/components/Buttons/AppButton.tsx'
import ThemeToggle from 'src/core/components/Controls/ThemeToggle.tsx'
import MainLogo from 'src/core/components/Logos/MainLogo.tsx'
import { clinic } from 'src/data/clinic.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useAppHeader from 'src/modules/header/hooks/useAppHeader.ts'
import LanguageSwitch from 'src/modules/header/views/LanguageSwitch.tsx'

const AppHeader = () => {
  const { t, to } = useLocale()
  const { navItems, headerRef, isHidden, menuRef, openMenu, closeMenu } = useAppHeader()

  return (
    <>
      {/* Keyboard focus inside brings a hidden header back. */}
      <header
        ref={headerRef}
        className={`pointer-events-none fixed inset-x-0 top-3.5 z-40 transition-[translate] duration-500 ease-premium has-focus-visible:translate-y-0 ${isHidden ? '-translate-y-28' : ''}`}
      >
        <div className='container-page'>
          <div className='header-bar pointer-events-auto flex h-(--header-height) items-center justify-between gap-3 rounded-full border border-(--card-border) bg-(--glass) pr-3 pl-5 shadow-card backdrop-blur-xl xl:gap-6'>
            <Link to={to('/')} aria-label={t.seo.brand} className='header-item rounded-full'><MainLogo /></Link>

            <nav aria-label={t.menu.label} className='hidden lg:block'>
              <ul className='flex items-center gap-5 xl:gap-8'>
                {navItems.map(({ label, path }) => (
                  <li key={path} className='header-item'>
                    <Link to={path} className='nav-link inline-flex min-h-11 items-center text-button font-medium text-ink whitespace-nowrap'>{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className='flex items-center gap-1 sm:gap-2'>
              <div className='header-item flex'><ThemeToggle /></div>
              <div className='header-item'><LanguageSwitch /></div>
              <div className='header-item flex lg:hidden'>
                <button type='button' aria-label={t.menu.open} aria-haspopup='dialog' onClick={openMenu} className='icon-btn'>
                  <MenuIcon size={24} strokeWidth={1.8} />
                </button>
              </div>
              <div className='header-item hidden xl:block'>
                <AppButton href={to('/#appointment')} isCompact className='whitespace-nowrap'>{t.actions.book}</AppButton>
              </div>
            </div>
          </div>
        </div>
      </header>

      <dialog ref={menuRef} aria-label={t.menu.label} className='mobile-menu'>
        <div className='container-page flex min-h-full flex-col pb-8'>
          <div className='flex h-(--header-space) shrink-0 items-center justify-between'>
            <MainLogo />
            <button type='button' aria-label={t.menu.close} onClick={closeMenu} className='icon-btn -mr-2.5'>
              <XIcon size={24} strokeWidth={1.8} />
            </button>
          </div>

          <nav aria-label={t.menu.label} className='my-6'>
            <ul>
              {navItems.map(({ label, path }, index) => (
                <li key={path} style={{ transitionDelay: `${0.08 + index * 0.05}s` }} className='mobile-menu-item border-b border-line'>
                  <Link to={path} onClick={closeMenu} className='flex min-h-16 items-center font-heading text-2xl font-semibold text-heading'>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className='mt-auto flex flex-col gap-3'>
            <AppButton href={to('/#appointment')} onClick={closeMenu}>{t.actions.book}</AppButton>
            <AppButton href={clinic.phoneHref} variant='secondary'>
              <PhoneIcon size={18} strokeWidth={1.8} />
              {clinic.phone}
            </AppButton>
          </div>
        </div>
      </dialog>
    </>
  )
}

export default AppHeader
