const MARK_COUNT = 16
const CENTER_X = 200
const RADIUS_X = 180
const RADIUS_Y = 250
const BASELINE = 270

/** Sixteen marks, one per tooth, set along the curve of an upper dental arch and pointing outwards. */
const marks = Array.from({ length: MARK_COUNT }, (_, index) => {
  const angle = Math.PI * (0.04 + 0.92 * index / (MARK_COUNT - 1))
  const x = CENTER_X - RADIUS_X * Math.cos(angle)
  const y = BASELINE - RADIUS_Y * Math.sin(angle)
  const rotation = -Math.atan2(RADIUS_Y * Math.cos(angle), RADIUS_X * Math.sin(angle)) * 180 / Math.PI
  return { x: x.toFixed(1), y: y.toFixed(1), rotation: rotation.toFixed(1) }
})

interface ArchMarksProps {
  className?: string
}

const ArchMarks = ({ className = '' }: ArchMarksProps) => (
  <svg viewBox='0 0 400 290' fill='none' aria-hidden='true' className={className}>
    {marks.map(({ x, y, rotation }) => (
      <line
        key={x}
        x1='0'
        y1='-9'
        x2='0'
        y2='9'
        transform={`translate(${x} ${y}) rotate(${rotation})`}
        stroke='currentColor'
        strokeWidth='3'
        strokeLinecap='round'
      />
    ))}
  </svg>
)

export default ArchMarks
