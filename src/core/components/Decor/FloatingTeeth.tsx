import { gsap } from 'gsap'
import ToothIcon from 'src/core/components/Logos/ToothIcon.tsx'
import useGsap from 'src/hooks/useGsap.ts'

interface FloatingTooth {
  /** Position, size and color. */
  className: string
  rotation: number
  /** Pixels the tooth travels while the section scrolls past. */
  parallax: number
}

interface FloatingTeethProps {
  teeth: Array<FloatingTooth>
}

const float = () => {
  gsap.utils.toArray<SVGElement>('.floating-tooth svg').forEach((tooth, index) => {
    gsap.to(tooth, { y: 18, rotation: '+=10', duration: 3.2 + index * 0.7, ease: 'sine.inOut', repeat: -1, yoyo: true })
  })
}

/** Teeth that hover in the background and drift on scroll. The page must use useScrollReveal. */
const FloatingTeeth = ({ teeth }: FloatingTeethProps) => {
  const ref = useGsap<HTMLDivElement>(float)

  return (
    <div ref={ref} aria-hidden='true' className='pointer-events-none absolute inset-0 overflow-hidden'>
      {teeth.map(({ className, rotation, parallax }) => (
        <div key={className} data-parallax={parallax} className={`floating-tooth absolute ${className}`}>
          <div style={{ rotate: `${rotation}deg` }}><ToothIcon className='w-full' /></div>
        </div>
      ))}
    </div>
  )
}

export default FloatingTeeth
