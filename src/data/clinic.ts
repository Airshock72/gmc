import type { Locale, Localized } from 'src/core/types'

export interface Review {
  author: string
  rating: number
  /** Exactly as written, in the original language. End with an ellipsis where the source is cut off. */
  text: string
  locale: Locale
  /** Share link of the single review. Falls back to the clinic's Google Maps listing. */
  url?: string
}

interface Clinic {
  name: string
  /** The name on the Google Maps listing. Never shown: it only helps search engines match the site to it. */
  listingName: string
  phone: string
  phoneHref: string
  /** Digits only, with the country code, as wa.me links expect. */
  whatsAppNumber: string
  address: Localized
  addressShort: Localized
  structuredAddress: { street: string, city: string, postalCode: string, countryCode: string }
  coordinates: { latitude: number, longitude: number }
  googleMapsUrl: string
  directionsUrl: string
  mapEmbedUrl: string
  facebookUrl: string
  rating: { value: number, count: number, isVerified: boolean }
  openingHours: Localized & { opens: string, closes: string }
  reviews: Array<Review>
  usesStockPhotos: boolean
  isDemo: boolean
}

/** The clinic's Google Maps listing: its id and exact pin. Searching by name or street lands elsewhere. */
const MAPS_LISTING_ID = '439440385888930306'
const COORDINATES = { latitude: 41.7129521, longitude: 44.8798244 }

/** Single source of truth for business facts. Never repeat these values in components. */
export const clinic: Clinic = {
  name: 'GMC',
  listingName: 'Dental clinic GMS',

  phone: '+995 599 58 69 00',
  phoneHref: 'tel:+995599586900',
  whatsAppNumber: '995599586900',

  address: {
    ka: 'ვიქტორ კუპრაძის ქუჩა 74, კორპუსი 2, თბილისი',
    en: 'Viktor Kupradze Street 74, Building 2, Tbilisi, Georgia'
  },
  addressShort: {
    ka: 'ვიქტორ კუპრაძის 74, თბილისი',
    en: 'Viktor Kupradze St 74, Tbilisi'
  },
  structuredAddress: {
    street: 'Viktor Kupradze Street 74, Building 2',
    city: 'Tbilisi',
    postalCode: '0163',
    countryCode: 'GE'
  },
  coordinates: COORDINATES,

  googleMapsUrl: 'https://www.google.com/maps/place/Dental+clinic+GMS+%E2%80%9C%E1%83%AF%E1%83%98+%E1%83%94%E1%83%9B+%E1%83%94%E1%83%A1%E2%80%9D%F0%9F%A6%B7/@41.7129561,44.8772495,17z/data=!3m1!4b1!4m6!3m5!1s0x40441342c6677cdb:0x61934b3e4deca02!8m2!3d41.7129521!4d44.8798244!16s%2Fg%2F11tdpcrqh9',
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${COORDINATES.latitude},${COORDINATES.longitude}`,
  mapEmbedUrl: `https://www.google.com/maps?cid=${MAPS_LISTING_ID}&z=16&output=embed`,
  facebookUrl: 'https://www.facebook.com/p/GMC-Clinic-61575632738798/',

  // Read from the Google Maps listing on 2026-12-18. It does not update itself: recheck it from time to time,
  // or set isVerified to false to hide the numbers.
  rating: { value: 4.9, count: 100, isVerified: true },

  // Every day of the week. opens and closes feed the structured data for search engines.
  openingHours: {
    ka: 'ყოველდღე, 11:00–18:00',
    en: 'Every day, 11 am–6 pm',
    opens: '11:00',
    closes: '18:00'
  },

  // Genuine Google reviews only. While empty, the section just links to Google Maps.
  reviews: [
    {
      author: 'Keti',
      rating: 5,
      locale: 'en',
      text: 'GMS Clinic offered me an Excellent service. I booked my appointment while I was still in Paris and from the moment I arrived in Georgia, I was genuinely impressed by their professionalism and attention to detail. …'
    },
    {
      author: 'ზაური აბელაშვილი',
      rating: 5,
      locale: 'ka',
      text: '18 წელია უკვე ჩემი ოჯახის ექიმია მარი სახიაშვილი ნამდვილად საუკეთესოა ❤️❤️❤️'
    },
    {
      author: 'Qristi Bartia',
      rating: 5,
      locale: 'ka',
      text: 'არაჩვეულებრივი გუნდი ,თბილი ,მეგობრული გარემო და რაც მთავარია პროფესიონალები თავის საქმეში ! ვუწევ სრულ რეკომენდაციას …'
    }
  ],

  // Shows the "illustrative photos" notes. Set to false once /public/images has real clinic photos.
  usesStockPhotos: true,

  // Shows the demo notice in the footer and stops the form from opening WhatsApp. Set to false for a real launch.
  isDemo: true
}
