/** Traced from a photo of the clinic's wall sign. Swap the paths for the original artwork when it is available. */
const PATHS = [
  'M425 390C380 300 385 225 430 190C470 160 520 170 560 192C600 212 640 215 675 208C665 225 655 234 640 238C610 245 575 235 530 210C490 190 445 200 428 245C412 290 425 340 450 385Z',
  'M672 208C690 180 730 175 765 192C825 225 845 300 797 378L775 377C810 310 805 250 760 212C735 192 700 195 672 208Z',
  'M447 558C428 640 435 740 478 850Q487 862 496 848C515 770 540 690 582 605L566 592C525 650 500 710 485 785C465 710 460 630 468 562Z',
  'M635 612C675 690 700 770 712 858Q723 872 735 860C780 780 800 680 773 570L753 576C760 650 748 730 727 795C712 720 690 650 650 598Z'
]

interface ToothMarkProps {
  className?: string
  /** The name across the middle. Too small to read below about 100px of height. */
  hasLettering?: boolean
}

const ToothMark = ({ className = '', hasLettering = false }: ToothMarkProps) => (
  <svg viewBox='375 162 466 712' fill='currentColor' aria-hidden='true' className={className}>
    {/* The compact version is slightly bolder, so the outline holds up at header size. */}
    <g stroke='currentColor' strokeWidth={hasLettering ? 0 : 12} strokeLinejoin='round'>
      {PATHS.map(path => <path key={path} d={path} />)}
    </g>
    {hasLettering && (
      <text
        x='608'
        y='522'
        textAnchor='middle'
        textLength='360'
        lengthAdjust='spacingAndGlyphs'
        transform='translate(64 0) skewX(-7)'
        fontSize='150'
        className='font-heading font-extrabold'
      >
        GMC
      </text>
    )}
  </svg>
)

export default ToothMark
