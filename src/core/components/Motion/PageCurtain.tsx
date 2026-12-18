import type { Ref } from 'react'
import ToothMark from 'src/core/components/Logos/ToothMark.tsx'

interface PageCurtainProps {
  ref: Ref<HTMLDivElement>
}

/** Closes over the old page and opens on the new one. usePageTransition animates it. */
const PageCurtain = ({ ref }: PageCurtainProps) => (
  <div ref={ref} aria-hidden='true' className='page-curtain'>
    <div className='page-curtain-back' />
    <div className='page-curtain-front'>
      <div className='page-curtain-logo flex flex-col items-center gap-5'>
        <ToothMark className='h-28 w-auto text-secondary' />
        <span className='font-heading text-3xl leading-none font-extrabold tracking-[0.3em] [text-indent:0.3em]'>GMC</span>
      </div>
    </div>
  </div>
)

export default PageCurtain
