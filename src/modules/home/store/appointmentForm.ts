import { type Dispatch, useReducer } from 'react'

export interface AppointmentValues {
  name: string
  /** Service slug, or '' when the visitor is not sure. */
  service: string
  /** ISO date (yyyy-mm-dd) or ''. */
  date: string
  time: string
  comment: string
}

export type AppointmentErrors = Partial<Record<'name' | 'date', string>>

export interface AppointmentFormStore {
  readonly values: AppointmentValues
  readonly errors: AppointmentErrors
  /** The WhatsApp link from the last valid submit. */
  readonly sentUrl: string | null
  /** A valid submit in demo mode, where nothing is sent. */
  readonly isDemoSubmitted: boolean
}

export type AppointmentFormAction =
  | { type: 'SET_VALUE', payload: Partial<AppointmentValues> }
  | { type: 'SET_ERRORS', payload: AppointmentErrors }
  | { type: 'SET_SENT_URL', payload: string }
  | { type: 'SET_DEMO_SUBMITTED' }

const appointmentFormReducer = (state: AppointmentFormStore, action: AppointmentFormAction): AppointmentFormStore => {
  switch (action.type) {
  case 'SET_VALUE':
    return { values: { ...state.values, ...action.payload }, errors: {}, sentUrl: null, isDemoSubmitted: false }
  case 'SET_ERRORS':
    return { ...state, errors: action.payload, sentUrl: null, isDemoSubmitted: false }
  case 'SET_SENT_URL':
    return { ...state, errors: {}, sentUrl: action.payload }
  case 'SET_DEMO_SUBMITTED':
    return { ...state, errors: {}, isDemoSubmitted: true }
  default:
    return state
  }
}

export const emptyValues: AppointmentValues = { name: '', service: '', date: '', time: '', comment: '' }

export const useAppointmentFormReducer = (values: AppointmentValues): [AppointmentFormStore, Dispatch<AppointmentFormAction>] =>
  useReducer(appointmentFormReducer, {
    values,
    errors: {},
    sentUrl: null,
    isDemoSubmitted: false
  })
