import { type FocusEvent, type RefObject, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

interface UsePopup {
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
  /** For the element that holds both the trigger and the popup. */
  rootRef: RefObject<HTMLDivElement | null>
  popupRef: RefObject<HTMLDivElement | null>
  /** For the same element as rootRef: closes the popup when focus leaves. */
  onBlur: (event: FocusEvent) => void
}

/** A popup under its trigger, or above it when there is no room below. Closes on an outside click. */
const usePopup = (): UsePopup => {
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const popupRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    const popup = popupRef.current
    if (!isOpen || !root || !popup) return

    const { top, bottom } = root.getBoundingClientRect()
    const isAbove = bottom + popup.offsetHeight + 16 > window.innerHeight && top > popup.offsetHeight + 16
    popup.dataset.placement = isAbove ? 'top' : 'bottom'

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const context = gsap.context(() => {
      gsap.from(popup, { opacity: 0, y: isAbove ? 10 : -10, scale: 0.97, duration: 0.3, ease: 'power3.out', clearProps: 'transform,opacity' })
      gsap.from(gsap.utils.toArray('[data-popup-item]', popup), { opacity: 0, y: 8, duration: 0.3, stagger: 0.02, delay: 0.04, ease: 'power3.out', clearProps: 'transform,opacity' })
    })
    return () => context.revert()
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onPointerDown = ({ target }: PointerEvent) => {
      if (!rootRef.current?.contains(target as Node)) setIsOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [isOpen])

  const onBlur = ({ relatedTarget }: FocusEvent) => {
    if (relatedTarget && !rootRef.current?.contains(relatedTarget as Node)) setIsOpen(false)
  }

  return { isOpen, setIsOpen, rootRef, popupRef, onBlur }
}

export default usePopup
