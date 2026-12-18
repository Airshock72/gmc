import type { ReactNode } from 'react'

const TOOTH_PATH = 'M24 10C20.800 7.400 17 6 13.600 7 8.600 8.400 6 13 7 18.600c.6 3.600 2 5.600 2.600 9.400.6 4.200.9 8.600 2.600 12 1.300 2.600 4.300 2.300 5.200-.5 1-3.200 1.300-9.500 6.600-9.500s5.600 6.300 6.600 9.500c.9 2.800 3.900 3.100 5.200.5 1.700-3.400 2-7.800 2.600-12 .6-3.800 2-5.800 2.600-9.400C42 13 39.400 8.400 34.400 7 31 6 27.200 7.400 24 10Z'

interface ToothIconProps {
  className?: string
  /** Extra SVG drawn on top of the tooth, in the same 48 by 48 space. */
  children?: ReactNode
}

/** A whole molar, for decoration and icons. The clinic's own mark is ToothMark. */
const ToothIcon = ({ className = '', children }: ToothIconProps) => (
  <svg viewBox='0 0 48 48' aria-hidden='true' className={className}>
    <path d={TOOTH_PATH} fill='currentColor' />
    {children}
  </svg>
)

export default ToothIcon
