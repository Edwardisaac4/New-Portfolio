import { useEffect } from "react"

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Keyboard focus for a modal dialog. While `open` is true, focus moves to the
 * first focusable element in `dialogRef` and Tab / Shift+Tab cycle inside the
 * dialog instead of reaching the page behind it. When it closes, focus goes
 * back to `returnFocusRef` if given, otherwise to whatever had it before
 * (usually the button that opened the dialog).
 *
 * @param {boolean} open Whether the dialog is showing.
 * @param {React.RefObject<HTMLElement>} dialogRef The dialog element.
 * @param {React.RefObject<HTMLElement>} [returnFocusRef] Where focus goes on close,
 *   for dialogs whose opener can't keep focus (e.g. a button disabled while it works).
 */
const useDialogFocus = (open, dialogRef, returnFocusRef) => {
    useEffect(() => {
        const dialog = dialogRef.current
        if (!open || !dialog) return

        const returnTo = returnFocusRef?.current ?? document.activeElement
        const focusables = () => [...dialog.querySelectorAll(FOCUSABLE)]
        focusables()[0]?.focus({ preventScroll: true })

        const keepFocusInside = (e) => {
            if (e.key !== "Tab") return
            const items = focusables()
            if (!items.length) return
            const first = items[0]
            const last = items[items.length - 1]
            const active = document.activeElement

            if (!dialog.contains(active)) {
                e.preventDefault()
                first.focus()
            } else if (e.shiftKey && active === first) {
                e.preventDefault()
                last.focus()
            } else if (!e.shiftKey && active === last) {
                e.preventDefault()
                first.focus()
            }
        }

        document.addEventListener("keydown", keepFocusInside)
        return () => {
            document.removeEventListener("keydown", keepFocusInside)
            // preventScroll: the opener is usually still on screen, and scrolling
            // to it would undo where the visitor was
            returnTo?.focus?.({ preventScroll: true })
        }
    }, [open, dialogRef, returnFocusRef])
}

export default useDialogFocus
