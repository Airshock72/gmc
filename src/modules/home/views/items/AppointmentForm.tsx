import { MessageCircleIcon } from 'lucide-react'
import ExternalLink from 'src/core/components/Buttons/ExternalLink.tsx'
import AppDatePicker from 'src/core/components/Forms/AppDatePicker.tsx'
import AppFormItem from 'src/core/components/Forms/AppFormItem.tsx'
import AppSelect from 'src/core/components/Forms/AppSelect.tsx'
import { clinic } from 'src/data/clinic.ts'
import { services } from 'src/data/services.ts'
import useLocale from 'src/hooks/useLocale.ts'
import { getTimeOptions, getToday } from 'src/modules/home/helpers/appointment.ts'
import useAppointmentForm from 'src/modules/home/hooks/useAppointmentForm.ts'

const AppointmentForm = () => {
  const { t, locale } = useLocale()
  const { state: { values, errors, sentUrl, isDemoSubmitted }, nameRef, dateRef, onChange, onSubmit } = useAppointmentForm()
  const { form } = t.appointment
  const demoNote = isDemoSubmitted ? form.demoSubmitted : form.demoNote
  const note = clinic.isDemo ? demoNote : form.note

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby='appointment-form-title' className='rounded-2xl border border-(--card-border) bg-surface p-6 text-ink shadow-hover md:p-9'>
      <h3 id='appointment-form-title' className='text-card'>{form.title}</h3>

      <div className='mt-7 grid gap-x-4 gap-y-5 sm:grid-cols-2'>
        <AppFormItem id='appointment-name' label={form.name} error={errors.name} className='sm:col-span-2'>
          <input
            ref={nameRef}
            id='appointment-name'
            type='text'
            autoComplete='name'
            required
            maxLength={80}
            value={values.name}
            onChange={({ target }) => onChange({ name: target.value })}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'appointment-name-error' : undefined}
            className='form-control'
          />
        </AppFormItem>

        <AppFormItem id='appointment-service' label={form.service} className='sm:col-span-2'>
          <AppSelect
            id='appointment-service'
            labelId='appointment-service-label'
            value={values.service}
            options={[{ value: '', label: form.serviceAny }, ...services.map(({ slug, title }) => ({ value: slug, label: title[locale] }))]}
            onChange={service => onChange({ service })}
          />
        </AppFormItem>

        <AppFormItem id='appointment-date' label={form.date} error={errors.date}>
          <AppDatePicker
            ref={dateRef}
            id='appointment-date'
            labelId='appointment-date-label'
            value={values.date}
            min={getToday()}
            placeholder={form.datePlaceholder}
            onChange={date => onChange({ date })}
            errorId={errors.date ? 'appointment-date-error' : undefined}
          />
        </AppFormItem>

        <AppFormItem id='appointment-time' label={form.time}>
          <AppSelect
            id='appointment-time'
            labelId='appointment-time-label'
            value={values.time}
            options={[{ value: '', label: form.timeAny }, ...getTimeOptions().map(time => ({ value: time, label: time }))]}
            onChange={time => onChange({ time })}
          />
        </AppFormItem>

        <AppFormItem id='appointment-comment' label={form.comment} hint={form.optional} className='sm:col-span-2'>
          <textarea
            id='appointment-comment'
            rows={2}
            maxLength={500}
            value={values.comment}
            onChange={({ target }) => onChange({ comment: target.value })}
            className='form-control'
          />
        </AppFormItem>
      </div>

      <button type='submit' className='app-btn app-btn-primary mt-6 w-full cursor-pointer'>
        <MessageCircleIcon size={19} strokeWidth={1.8} />
        {form.submit}
      </button>

      <div role='status' className='mt-4 text-caption text-ink-muted'>
        {sentUrl
          ? <>
            <p className='font-medium text-primary'>{form.opened}</p>
            <ExternalLink href={sentUrl} className='inline-flex min-h-11 items-center underline underline-offset-4'>{form.openAgain}</ExternalLink>
          </>
          : <p className={isDemoSubmitted ? 'font-medium text-primary' : ''}>{note}</p>}
      </div>
    </form>
  )
}

export default AppointmentForm
