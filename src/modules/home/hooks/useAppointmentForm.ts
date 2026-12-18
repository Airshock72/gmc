import { type RefObject, type SubmitEvent, useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { clinic } from 'src/data/clinic.ts'
import { services } from 'src/data/services.ts'
import useLocale from 'src/hooks/useLocale.ts'
import { getToday, getWhatsAppUrl } from 'src/modules/home/helpers/appointment.ts'
import {
  type AppointmentErrors, type AppointmentFormStore, type AppointmentValues, emptyValues, useAppointmentFormReducer
} from 'src/modules/home/store/appointmentForm.ts'

interface UseAppointmentForm {
  state: AppointmentFormStore
  nameRef: RefObject<HTMLInputElement | null>
  dateRef: RefObject<HTMLButtonElement | null>
  onChange: (values: Partial<AppointmentValues>) => void
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void
}

/** What was typed so far. Outlives the form, because the page restarts when the language changes. */
let draft: AppointmentValues = emptyValues

/** A service page passes its slug in the router state, so the form opens with that service selected. */
const getInitialService = (state: unknown): string => {
  const slug = (state as { service?: string } | null)?.service
  return services.some(service => service.slug === slug) ? slug! : draft.service
}

const useAppointmentForm = (): UseAppointmentForm => {
  const { t, locale } = useLocale()
  const location = useLocation()
  const [state, dispatch] = useAppointmentFormReducer({ ...draft, service: getInitialService(location.state) })
  const nameRef = useRef<HTMLInputElement>(null)
  const dateRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    draft = state.values
  }, [state.values])

  const validate = ({ name, date }: AppointmentValues): AppointmentErrors => ({
    ...(!name.trim() && { name: t.appointment.form.nameRequired }),
    ...(date && date < getToday() && { date: t.appointment.form.datePast })
  })

  const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const errors = validate(state.values)
    if (errors.name || errors.date) {
      dispatch({ type: 'SET_ERRORS', payload: errors })
      const invalidRef = errors.name ? nameRef : dateRef
      invalidRef.current?.focus()
      return
    }

    if (clinic.isDemo) {
      dispatch({ type: 'SET_DEMO_SUBMITTED' })
      return
    }

    const url = getWhatsAppUrl(state.values, t, locale)
    window.open(url, '_blank', 'noopener')
    dispatch({ type: 'SET_SENT_URL', payload: url })
  }

  return {
    state,
    nameRef,
    dateRef,
    onChange: (values) => dispatch({ type: 'SET_VALUE', payload: values }),
    onSubmit
  }
}

export default useAppointmentForm
