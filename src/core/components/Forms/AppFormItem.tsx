import type { ReactNode } from 'react'

interface AppFormItemProps {
  /** Id of the control. The label gets "<id>-label", the error gets "<id>-error" for aria-describedby. */
  id: string
  label: string
  hint?: string
  error?: string
  className?: string
  children: ReactNode
}

const AppFormItem = ({ id, label, hint, error, className = '', children }: AppFormItemProps) => (
  <div className={className}>
    <label id={`${id}-label`} htmlFor={id} className='mb-2 block text-caption font-medium text-ink-muted'>
      {label}
      {hint && <span className='font-normal'> ({hint})</span>}
    </label>
    {children}
    {error && <p id={`${id}-error`} className='mt-1.5 text-caption font-medium text-danger'>{error}</p>}
  </div>
)

export default AppFormItem
