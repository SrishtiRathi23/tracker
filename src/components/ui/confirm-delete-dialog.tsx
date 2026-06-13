"use client";

import { useEffect, useRef } from "react";

type ConfirmDeleteDialogProps = {
  open: boolean;
  title: string;
  description: string;
  onConfirm: () => void;
  onClose: () => void;
};

export function ConfirmDeleteDialog({ open, title, description, onConfirm, onClose }: ConfirmDeleteDialogProps) {
  const cancelRef = useRef<HTMLButtonElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) {
      return;
    }

    cancelRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseRef.current();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-[#061840]/18 px-4">
      <div className="w-full max-w-md rounded-[28px] border border-quest-stroke bg-white p-6 shadow-card">
        <h2 className="text-2xl font-black text-quest-navy">{title}</h2>
        <p className="mt-3 text-sm leading-6 text-quest-muted">{description}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button ref={cancelRef} type="button" onClick={onClose} className="rounded-full border border-quest-stroke px-4 py-2 font-bold text-quest-navy">
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="rounded-full bg-quest-coral px-4 py-2 font-bold text-white"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
