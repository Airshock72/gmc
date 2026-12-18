import ToothMark from 'src/core/components/Logos/ToothMark.tsx'
import { clinic } from 'src/data/clinic.ts'

interface StackedLogoProps {
  className?: string
}

/** The full mark with the name across the middle. */
const StackedLogo = ({ className = '' }: StackedLogoProps) => (
  <span role='img' aria-label={clinic.name} className={`inline-block ${className}`}>
    <ToothMark hasLettering className='h-40 w-auto' />
  </span>
)

export default StackedLogo
