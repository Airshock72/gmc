// Relative imports only: vite.config.ts loads this file too, where the src/ alias does not exist yet.
import { clinic } from '../../data/clinic.ts'
import { type Service, services } from '../../data/services.ts'
import { localizePath } from '../helpers/index.ts'
import { en } from '../i18n/en.ts'
import { ka } from '../i18n/ka.ts'
import type { Locale } from '../types/index.ts'

const dictionaries = { ka, en }

export const LOCALES: Array<Locale> = ['ka', 'en']

/** Every page a search engine should know, without the language prefix. */
export const PAGES: Array<string> = ['/', ...services.map(({ slug }) => `/services/${slug}`)]

export const getService = (page: string): Service | undefined => services.find(({ slug }) => page === `/services/${slug}`)

export interface PageSeo {
  title: string
  description: string
}

export const getPageSeo = (page: string, locale: Locale): PageSeo => {
  const { seo } = dictionaries[locale]
  const service = getService(page)

  return service
    ? { title: `${service.title[locale]} | ${seo.brand}`, description: `${service.summary[locale]} ${service.intro[locale]}` }
    : { title: seo.title, description: seo.description }
}

/** Only confirmed facts belong here. The Google rating stays out: search engines reject self-published ratings. */
export const getStructuredData = (siteUrl: string, page: string, locale: Locale): object => {
  const { nav, seo } = dictionaries[locale]
  const clinicId = `${siteUrl}/#clinic`
  const getUrl = (path: string) => siteUrl + localizePath(path, locale)
  const service = getService(page)

  const dentist = {
    '@type': 'Dentist',
    '@id': clinicId,
    name: clinic.name,
    alternateName: clinic.listingName,
    description: seo.description,
    url: getUrl('/'),
    image: `${siteUrl}/images/og-image.jpg`,
    telephone: clinic.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: clinic.structuredAddress.street,
      addressLocality: clinic.structuredAddress.city,
      postalCode: clinic.structuredAddress.postalCode,
      addressCountry: clinic.structuredAddress.countryCode
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: clinic.openingHours.opens,
      closes: clinic.openingHours.closes
    },
    geo: { '@type': 'GeoCoordinates', ...clinic.coordinates },
    hasMap: clinic.googleMapsUrl,
    sameAs: [clinic.facebookUrl]
  }

  const website = { '@type': 'WebSite', '@id': `${siteUrl}/#website`, name: clinic.name, url: `${siteUrl}/`, inLanguage: LOCALES }

  const servicePage = service && [
    {
      '@type': 'Service',
      name: service.title[locale],
      description: service.intro[locale],
      url: getUrl(page),
      provider: { '@id': clinicId },
      areaServed: clinic.structuredAddress.city,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: service.title[locale],
        itemListElement: service.treatments.map(({ name, text }) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: name[locale], description: text[locale] }
        }))
      }
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: nav.home, item: getUrl('/') },
        { '@type': 'ListItem', position: 2, name: service.title[locale], item: getUrl(page) }
      ]
    }
  ]

  return { '@context': 'https://schema.org', '@graph': [dentist, website, ...servicePage ?? []] }
}
