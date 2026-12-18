import { type Dictionary, format } from 'src/core/i18n'
import { formatDate, toIsoDate } from 'src/core/helpers/date.ts'
import type { Locale } from 'src/core/types'
import { clinic } from 'src/data/clinic.ts'
import { services } from 'src/data/services.ts'
import type { AppointmentValues } from 'src/modules/home/store/appointmentForm.ts'

/** Today in the visitor's time zone as yyyy-mm-dd. */
export const getToday = (): string => toIsoDate(new Date())

/** Every full hour the clinic is open, the closing hour excluded. */
export const getTimeOptions = (): Array<string> => {
  const opens = parseInt(clinic.openingHours.opens)
  const closes = parseInt(clinic.openingHours.closes)
  return Array.from({ length: closes - opens }, (_, index) => `${opens + index}:00`)
}

/** One line per filled field. Empty optional fields are left out. */
export const getWhatsAppUrl = (values: AppointmentValues, t: Dictionary, locale: Locale): string => {
  const { message } = t.appointment.form
  const service = services.find(({ slug }) => slug === values.service)
  const when = [values.date && formatDate(values.date), values.time].filter(Boolean).join(', ')

  const text = [
    message.greeting,
    format(message.name, { value: values.name.trim() }),
    service && format(message.service, { value: service.title[locale] }),
    when && format(message.when, { value: when }),
    values.comment.trim() && format(message.comment, { value: values.comment.trim() })
  ].filter(Boolean).join('\n')

  return `https://wa.me/${clinic.whatsAppNumber}?text=${encodeURIComponent(text)}`
}
