"use client";

import { useEffect, useRef } from "react";

/**
 * Opens a native modal <dialog> while `open` is true. showModal() gives focus trapping, Esc and an
 * inert page; the dialog then focuses itself (as MobileMenu does) so no focus ring appears on the
 * first control after a tap. Wire the dialog's onClose to set `open` back to false.
 */
export function useModalDialog(open: boolean) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      dialog.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return ref;
}
