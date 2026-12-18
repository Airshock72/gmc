import { clinic } from 'src/data/clinic.ts'
import useLocale from 'src/hooks/useLocale.ts'

interface StockPhotoNoteProps {
  className?: string
}

/** Stock photos must never pass for the real clinic. Disappears when clinic.usesStockPhotos is false. */
const StockPhotoNote = ({ className = '' }: StockPhotoNoteProps) => {
  const { t } = useLocale()

  if (!clinic.usesStockPhotos) return null

  return <p className={`text-caption ${className}`}>{t.gallery.stockNote}</p>
}

export default StockPhotoNote
