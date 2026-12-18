import ToothMark from 'src/core/components/Logos/ToothMark.tsx'
import { clinic } from 'src/data/clinic.ts'

/** Compact horizontal logo for the header. */
const MainLogo = () => (
  <span className='group flex items-center gap-2.5 font-heading text-heading whitespace-nowrap'>
    <ToothMark className='h-10 w-auto shrink-0 text-primary transition-[rotate] duration-500 ease-premium group-hover:-rotate-12' />
    <span lang='en' className='text-2xl leading-none font-extrabold tracking-wide'>{clinic.name}</span>
  </span>
)

export default MainLogo
