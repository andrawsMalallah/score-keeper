'use client'

import { useEffect, useId, useRef } from 'react'
import { IconButton } from './IconButton'

interface ModalProps {
  open: boolean
  title: string
  /** Called for the close button, Escape, the back gesture and a backdrop tap. */
  onClose: () => void
  children: React.ReactNode
}

/**
 * A panel in the middle of the screen, used for every pick, entry and
 * confirmation in the app.
 *
 * Built on <dialog showModal()> so focus trapping, Escape-to-close, inert
 * background and the top layer all come from the platform rather than from
 * hand-rolled key handling.
 */
export function Modal({ open, title, onClose, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  /*
   * Depends on `open`, not just on mount: React keeps the component instance
   * alive across open/closed transitions, so an empty dependency array runs
   * once and leaves later openings as an inert <dialog> that renders nothing.
   */
  useEffect(() => {
    const dialog = dialogRef.current
    if (open && dialog && !dialog.open) dialog.showModal()
  }, [open])

  // Unmounted while closed rather than hidden. Callers derive titles from the
  // item being acted on, which is null when the modal is shut.
  if (!open) return null

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        // React bubbles this from a confirmation opened inside this modal.
        if (event.target !== event.currentTarget) return
        event.preventDefault()
        onClose()
      }}
      // The content fills the dialog, so a click landing on the dialog element
      // itself can only have come from the backdrop.
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="modal"
    >
      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <div className="flex items-center justify-between gap-3">
          <h2 id={titleId} className="min-w-0 font-display text-3xl font-extrabold text-fg">
            {title}
          </h2>
          <IconButton icon="close" label="Close" onClick={onClose} />
        </div>
        {children}
      </div>
    </dialog>
  )
}
