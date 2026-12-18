import { type KeyboardEvent, type Ref, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { gsap } from 'gsap'
import { addDays, addMonths, formatDate, getDateParts, getMonthDays, getWeekday, toIsoDate } from 'src/core/helpers/date.ts'
import useLocale from 'src/hooks/useLocale.ts'
import usePopup from 'src/hooks/usePopup.ts'

interface AppDatePickerProps {
  id: string
  labelId: string
  /** yyyy-mm-dd or ''. */
  value: string
  /** The first day that can be chosen, as yyyy-mm-dd. */
  min: string
  placeholder: string
  onChange: (value: string) => void
  errorId?: string
  ref?: Ref<HTMLButtonElement>
}

const AppDatePicker = ({ id, labelId, value, min, placeholder, onChange, errorId, ref }: AppDatePickerProps) => {
  const { t: { calendar } } = useLocale()
  const { isOpen, setIsOpen, rootRef, popupRef, onBlur } = usePopup()
  /** The day that arrow keys move from. Its month is the one on screen. */
  const [current, setCurrent] = useState(value || min)
  const daysRef = useRef<HTMLDivElement>(null)
  const direction = useRef(0)
  const shouldFocusDay = useRef(false)

  const today = toIsoDate(new Date())
  const { year, month } = getDateParts(current)
  const days = getMonthDays(current)

  useEffect(() => {
    if (!isOpen || !shouldFocusDay.current) return
    shouldFocusDay.current = false
    daysRef.current?.querySelector<HTMLElement>(`[data-date="${current}"]`)?.focus({ preventScroll: true })
  }, [isOpen, current])

  // A new month slides in from the side it comes from.
  useLayoutEffect(() => {
    if (!isOpen || direction.current === 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const tween = gsap.from(daysRef.current, { x: direction.current * 28, opacity: 0, duration: 0.35, ease: 'power3.out', clearProps: 'transform,opacity' })
    direction.current = 0
    return () => { tween.revert() }
  }, [isOpen, year, month])

  const moveTo = (date: string) => {
    const next = date < min ? min : date
    direction.current = Math.sign(getMonthDays(next)[0].localeCompare(days[0]))
    setCurrent(next)
  }

  const open = () => {
    direction.current = 0
    shouldFocusDay.current = true
    setCurrent(value && value >= min ? value : min)
    setIsOpen(true)
  }

  const close = () => {
    setIsOpen(false)
    document.getElementById(id)?.focus({ preventScroll: true })
  }

  const select = (date: string) => {
    onChange(date)
    close()
  }

  const onDayKeyDown = (event: KeyboardEvent) => {
    const targets: Partial<Record<string, string>> = {
      ArrowLeft: addDays(current, -1),
      ArrowRight: addDays(current, 1),
      ArrowUp: addDays(current, -7),
      ArrowDown: addDays(current, 7),
      Home: addDays(current, -getWeekday(current)),
      End: addDays(current, 6 - getWeekday(current)),
      PageUp: addMonths(current, -1),
      PageDown: addMonths(current, 1)
    }
    const target = targets[event.key]
    if (!target) return
    event.preventDefault()
    shouldFocusDay.current = true
    moveTo(target)
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Escape' || !isOpen) return
    event.preventDefault()
    close()
  }

  return (
    <div ref={rootRef} onBlur={onBlur} onKeyDown={onKeyDown} className='relative'>
      <button
        ref={ref}
        type='button'
        id={id}
        aria-haspopup='dialog'
        aria-expanded={isOpen}
        aria-labelledby={`${labelId} ${id}`}
        aria-describedby={errorId}
        aria-invalid={Boolean(errorId)}
        onClick={() => isOpen ? setIsOpen(false) : open()}
        className='form-control cursor-pointer'
      >
        <span className={`truncate tabular-nums ${value ? '' : 'text-ink-muted'}`}>{value ? formatDate(value) : placeholder}</span>
        <CalendarIcon size={18} strokeWidth={1.8} className='shrink-0 text-primary' />
      </button>

      {isOpen && (
        <div ref={popupRef} role='dialog' aria-labelledby={labelId} className='form-popup w-80 max-w-[calc(100vw-5.5rem)] p-3!'>
          <div className='mb-1 flex items-center justify-between'>
            <button
              type='button'
              aria-label={calendar.previousMonth}
              disabled={days[0] <= min}
              onClick={() => moveTo(addMonths(current, -1))}
              className='icon-btn disabled:pointer-events-none disabled:opacity-30'
            >
              <ChevronLeftIcon size={20} strokeWidth={1.8} />
            </button>
            <p aria-live='polite' className='font-heading text-button font-semibold text-heading'>{calendar.months[month]} {year}</p>
            <button type='button' aria-label={calendar.nextMonth} onClick={() => moveTo(addMonths(current, 1))} className='icon-btn'>
              <ChevronRightIcon size={20} strokeWidth={1.8} />
            </button>
          </div>

          <div aria-hidden='true' className='grid grid-cols-7 text-center text-xs font-medium text-ink-muted'>
            {calendar.weekdays.map(weekday => <span key={weekday} className='py-1.5'>{weekday}</span>)}
          </div>

          <div ref={daysRef} onKeyDown={onDayKeyDown} className='grid grid-cols-7'>
            {days.map((date, index) => (
              <button
                key={date}
                type='button'
                data-date={date}
                data-today={date === today}
                disabled={date < min}
                tabIndex={date === current ? 0 : -1}
                aria-pressed={date === value}
                aria-current={date === today ? 'date' : undefined}
                aria-label={`${index + 1} ${calendar.months[month]} ${year}`}
                onClick={() => select(date)}
                style={index === 0 ? { gridColumnStart: getWeekday(date) + 1 } : undefined}
                className='calendar-day'
              >
                {index + 1}
              </button>
            ))}
          </div>

          <div className='mt-2 flex justify-between border-t border-line pt-2 text-button font-medium'>
            <button type='button' onClick={() => select('')} className='min-h-10 cursor-pointer rounded-full px-3 text-ink-muted transition-colors hover:text-heading'>
              {calendar.clear}
            </button>
            <button type='button' onClick={() => select(today)} className='min-h-10 cursor-pointer rounded-full px-3 text-primary transition-colors hover:bg-(--field-hover)'>
              {calendar.today}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default AppDatePicker
