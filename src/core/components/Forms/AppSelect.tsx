import { type KeyboardEvent, useEffect, useRef, useState } from 'react'
import { CheckIcon, ChevronDownIcon } from 'lucide-react'
import usePopup from 'src/hooks/usePopup.ts'

export interface SelectOption {
  value: string
  label: string
}

interface AppSelectProps {
  id: string
  /** Id of the visible label: a label element cannot name a custom listbox. */
  labelId: string
  value: string
  options: Array<SelectOption>
  onChange: (value: string) => void
}

const TYPEAHEAD_RESET_MS = 600

/** Select-only combobox: focus stays on the button, aria-activedescendant marks the current option. */
const AppSelect = ({ id, labelId, value, options, onChange }: AppSelectProps) => {
  const { isOpen, setIsOpen, rootRef, popupRef, onBlur } = usePopup()
  const [activeIndex, setActiveIndex] = useState(0)
  const typed = useRef({ text: '', at: 0 })
  const selectedIndex = Math.max(0, options.findIndex(option => option.value === value))
  const getOptionId = (index: number) => `${id}-option-${index}`

  useEffect(() => {
    if (isOpen) document.getElementById(`${id}-option-${activeIndex}`)?.scrollIntoView({ block: 'nearest' })
  }, [isOpen, activeIndex, id])

  const open = (index = selectedIndex) => {
    setActiveIndex(index)
    setIsOpen(true)
  }

  const select = (index: number) => {
    onChange(options[index].value)
    setIsOpen(false)
  }

  /** Finds the first option that starts with the letters typed in quick succession. */
  const findTyped = (key: string): number => {
    const now = Date.now()
    const isFresh = now - typed.current.at > TYPEAHEAD_RESET_MS
    typed.current = { text: (isFresh ? '' : typed.current.text) + key.toLowerCase(), at: now }
    return options.findIndex(({ label }) => label.toLowerCase().startsWith(typed.current.text))
  }

  const onKeyDown = (event: KeyboardEvent) => {
    const { key } = event
    if (event.ctrlKey || event.metaKey || event.altKey) return

    if (key === 'Tab') {
      if (isOpen) select(activeIndex)
      return
    }

    const last = options.length - 1
    const targets: Partial<Record<string, number>> = {
      ArrowDown: Math.min(activeIndex + 1, last),
      ArrowUp: Math.max(activeIndex - 1, 0),
      Home: 0,
      End: last
    }
    const target = targets[key]

    if (target !== undefined) {
      event.preventDefault()
      if (isOpen) setActiveIndex(target)
      else open()
    } else if (key === 'Enter' || key === ' ') {
      event.preventDefault()
      if (isOpen) select(activeIndex)
      else open()
    } else if (key === 'Escape' && isOpen) {
      event.preventDefault()
      setIsOpen(false)
    } else if (key.length === 1) {
      const match = findTyped(key)
      if (match >= 0) open(match)
    }
  }

  return (
    <div ref={rootRef} onBlur={onBlur} className='relative'>
      <button
        type='button'
        id={id}
        role='combobox'
        aria-haspopup='listbox'
        aria-expanded={isOpen}
        aria-controls={`${id}-listbox`}
        aria-labelledby={`${labelId} ${id}`}
        aria-activedescendant={isOpen ? getOptionId(activeIndex) : undefined}
        onClick={() => isOpen ? setIsOpen(false) : open()}
        onKeyDown={onKeyDown}
        className='form-control cursor-pointer'
      >
        <span className='truncate'>{options[selectedIndex].label}</span>
        <ChevronDownIcon size={18} strokeWidth={1.8} className={`shrink-0 text-primary transition-[rotate] duration-300 ease-premium ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div ref={popupRef} className='form-popup w-full'>
          <ul id={`${id}-listbox`} role='listbox' aria-labelledby={labelId} className='max-h-64 overflow-y-auto overscroll-contain [scrollbar-width:thin]'>
            {options.map((option, index) => (
              <li
                key={option.value}
                id={getOptionId(index)}
                role='option'
                aria-selected={index === selectedIndex}
                data-active={index === activeIndex}
                data-popup-item
                onPointerMove={() => setActiveIndex(index)}
                // Keeps focus on the button, so the popup does not close before the click.
                onMouseDown={event => event.preventDefault()}
                onClick={() => select(index)}
                className='select-option'
              >
                {option.label}
                {index === selectedIndex && <CheckIcon size={18} strokeWidth={2} className='shrink-0 text-accent' />}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default AppSelect
