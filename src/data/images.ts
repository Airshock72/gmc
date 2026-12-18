import type { Localized } from 'src/core/types'

export interface ImageAsset {
  /** File name in /public/images without the "-<width>.webp" suffix. */
  file: string
  widths: Array<number>
  /** Intrinsic height / width. */
  ratio: number
  alt: Localized
}

const LANDSCAPE = { widths: [640, 1400], ratio: 2 / 3 }

/** Replace a photo by exporting "<file>-<width>.webp" for each width and updating its alt text here. */
export const images = {
  hero: {
    file: 'hero-dental-clinic',
    widths: [640, 1080],
    ratio: 5 / 4,
    alt: { ka: 'სტომატოლოგი პაციენტს რენტგენის სურათს უხსნის', en: 'A dentist explaining an X-ray to a patient' }
  },
  smile: {
    ...LANDSCAPE,
    file: 'smile-portrait',
    alt: { ka: 'ქალის ბუნებრივი ღიმილი ახლო ხედით', en: 'Close-up of a woman smiling naturally' }
  },
  interior: {
    ...LANDSCAPE,
    file: 'clinic-interior',
    alt: { ka: 'ნათელი სტომატოლოგიური კაბინეტი ორი სავარძლით', en: 'A bright dental office with two treatment chairs' }
  },
  treatment: {
    ...LANDSCAPE,
    file: 'dental-treatment',
    alt: { ka: 'პირის ღრუს დათვალიერება სტომატოლოგიური სარკით', en: 'A dental examination with a mouth mirror' }
  },
  treatmentRoom: {
    ...LANDSCAPE,
    file: 'treatment-room',
    alt: { ka: 'სტომატოლოგიური სავარძელი ნათელ კაბინეტში', en: 'A dental chair in a sunlit treatment room' }
  },
  equipment: {
    ...LANDSCAPE,
    file: 'dental-equipment',
    alt: { ka: 'სტომატოლოგიური სავარძელი და აპარატურა', en: 'A dental chair and equipment' }
  },
  xrayReview: {
    ...LANDSCAPE,
    file: 'xray-review',
    alt: { ka: 'ექიმი კბილების რენტგენის სურათებს ათვალიერებს', en: 'A clinician reviewing dental X-rays' }
  },
  prostheticModel: {
    ...LANDSCAPE,
    file: 'prosthetic-model',
    alt: { ka: 'ხელები კბილების მოდელზე მუშაობის დროს', en: 'Hands working on a dental model' }
  },
  preventive: {
    ...LANDSCAPE,
    file: 'preventive-care',
    alt: { ka: 'კბილის ჯაგრისები მინის ჭურჭელში', en: 'Toothbrushes in a glass jar' }
  },
  aligners: {
    ...LANDSCAPE,
    file: 'clear-aligners',
    alt: { ka: 'ადამიანი გამჭვირვალე ელაინერს იკეთებს', en: 'A person fitting a clear aligner' }
  },
  implantModel: {
    ...LANDSCAPE,
    file: 'implant-model',
    alt: { ka: 'კბილის იმპლანტის სადემონსტრაციო მოდელი', en: 'A demonstration model of a dental implant' }
  },
  imaging: {
    ...LANDSCAPE,
    file: 'dental-imaging',
    alt: { ka: 'კბილების სკანირების სურათები პლანშეტზე', en: 'Dental scans on a tablet' }
  },
  patientTreatment: {
    ...LANDSCAPE,
    file: 'patient-treatment',
    alt: { ka: 'პაციენტი მკურნალობის დროს', en: 'A patient during treatment' }
  }
} satisfies Record<string, ImageAsset>

export type ImageKey = keyof typeof images
