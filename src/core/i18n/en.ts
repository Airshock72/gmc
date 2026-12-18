import type { Dictionary } from 'src/core/i18n/ka.ts'

export const en: Dictionary = {
  languageName: 'English',
  skipToContent: 'Skip to main content',
  menu: { label: 'Main menu', open: 'Open menu', close: 'Close menu' },
  theme: { toDark: 'Switch to dark theme', toLight: 'Switch to light theme' },
  language: 'Language',
  backToTop: 'Back to top',
  nav: {
    home: 'Home',
    about: 'About us',
    services: 'Services',
    approach: 'Our approach',
    contact: 'Contact'
  },
  actions: {
    book: 'Book an appointment',
    call: 'Call the clinic',
    exploreServices: 'Explore our services',
    directions: 'Get directions',
    learnMore: 'Learn more',
    readReviews: 'Reviews on Google Maps',
    backHome: 'Back to the home page',
    allServices: 'All services',
    newTab: 'opens in a new tab'
  },
  seo: {
    title: 'GMC | Dental clinic in Tbilisi, Georgia',
    description: 'GMC dental clinic at Viktor Kupradze Street 74, Tbilisi. General and aesthetic dentistry, orthodontics and implants. Call to arrange your visit.',
    brand: 'GMC'
  },
  hero: {
    titleLines: ['Your smile', 'deserves', 'exceptional care'],
    description: 'Modern dental care with a thoughtful approach to your comfort, health, and confidence.'
  },
  trust: {
    title: 'Key information',
    address: 'Address',
    phone: 'Phone',
    hours: 'Opening hours',
    rating: 'Google rating',
    ratingText: '{value} / 5 from {count} reviews',
    ratingUnknown: 'See it on Google Maps'
  },
  about: {
    title: 'Care that puts you first',
    lead: 'A visit to the dentist should feel calm and easy to follow. That is why the focus is on you: your questions, your comfort and your health.',
    text: 'GMC is in Varketili, Tbilisi. You can come to us for a routine check-up as well as for more complex treatment.'
  },
  services: {
    title: 'How we can help',
    description: 'From everyday prevention to restoring your teeth.',
    availability: 'Not every treatment may be available every day. Please check by phone when you book.',
    treatmentsTitle: 'What it includes',
    otherTitle: 'Other services',
    disclaimer: 'This page gives general information and does not replace a consultation with a dentist.',
    ctaTitle: 'Have a question?',
    ctaText: 'Call us and we will find a time for your visit that suits you.'
  },
  approach: {
    title: 'A better experience starts with care',
    text: 'What matters to us when you visit.',
    items: [
      { title: 'Centred on the patient', text: 'Treatment is planned around your needs and your preferences.' },
      { title: 'A wide range of services', text: 'General care, orthodontics, implants, prosthetics and hygiene in one clinic.' },
      { title: 'A convenient location', text: 'The clinic is on Viktor Kupradze Street in Varketili.' },
      { title: 'A welcoming environment', text: 'We want any question to be easy to ask, from your first call.' }
    ]
  },
  gallery: {
    title: 'A space where you can feel at ease',
    stockNote: 'Photos are illustrative and do not show the actual GMC clinic.'
  },
  reviews: {
    title: 'What patients say',
    emptyText: 'Patients share their reviews on Google Maps. You can read them there in full and unedited.',
    ratingLabel: 'Rated {value} out of 5'
  },
  calendar: {
    previousMonth: 'Previous month',
    nextMonth: 'Next month',
    today: 'Today',
    clear: 'Clear',
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    /** From Monday. */
    weekdays: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
  },
  appointment: {
    title: 'Let’s take care of your smile',
    text: 'Get in touch with GMC to arrange your visit.',
    orCall: 'Or call us',
    form: {
      title: 'Write to us on WhatsApp',
      name: 'Name',
      service: 'Service',
      serviceAny: 'Not sure yet',
      date: 'Preferred day',
      datePlaceholder: 'Choose a day',
      time: 'Preferred time',
      timeAny: 'Any time',
      comment: 'Comment',
      optional: 'optional',
      submit: 'Continue in WhatsApp',
      note: 'WhatsApp opens with your message ready. This is a request: the clinic confirms the time in its reply.',
      opened: 'Your message is ready. Press send in WhatsApp to send it.',
      demoNote: 'This is a demo: the form does not send anything.',
      demoSubmitted: 'Everything is filled in correctly. This is a demo, so nothing was sent to the clinic.',
      openAgain: 'WhatsApp did not open? Try this link',
      nameRequired: 'Enter your name',
      datePast: 'Choose today or a later date',
      message: {
        greeting: 'Hello, I would like to book an appointment.',
        name: 'Name: {value}',
        service: 'Service: {value}',
        when: 'Preferred time: {value}',
        comment: 'Comment: {value}'
      }
    }
  },
  contact: {
    title: 'How to find us',
    mapTitle: 'GMC on the map',
    openMap: 'Open in Google Maps'
  },
  footer: {
    navigation: 'Navigation',
    services: 'Services',
    contact: 'Contact',
    tagline: 'Dental clinic in Tbilisi, Georgia',
    rights: 'All rights reserved.',
    madeBy: 'Website made by Gela Lomidze',
    demo: 'This is a demo website, created for demonstration purposes only.'
  },
  notFound: {
    title: 'Page not found',
    text: 'The address may have changed, or the page no longer exists.'
  }
}
