"use client";

import { useEffect, useRef } from "react";

import { FieldRenderer, type FieldSchema } from "@/components/ui/field-renderer";
import { InlineForm } from "@/components/ui/inline-form";

type TrackerFormModalProps = {
  open: boolean;
  title: string;
  schema: FieldSchema[];
  values: Record<string, unknown>;
  onChange: (key: string, value: unknown) => void;
  onClose: () => void;
  onSubmit: () => void;
};

export function TrackerFormModal({ open, title, schema, values, onChange, onClose, onSubmit }: TrackerFormModalProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) {
      return;
    }

    closeRef.current?.focus();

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
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-[#061840]/18 px-4 py-6">
      <div className="max-h-[calc(100vh-3rem)] w-full max-w-4xl overflow-y-auto rounded-[28px] border border-quest-stroke bg-white p-6 shadow-card">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-black text-quest-navy">{title}</h2>
          <button ref={closeRef} type="button" onClick={onClose} className="rounded-full border border-quest-stroke px-4 py-2 font-bold text-quest-navy">
            Close
          </button>
        </div>
        <InlineForm>
          {schema.map((item) => (
            <FieldRenderer key={item.key} schema={item} value={values[item.key]} onChange={onChange} />
          ))}
        </InlineForm>
        <div className="mt-6 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="rounded-full border border-quest-stroke px-4 py-2 font-bold text-quest-navy">
            Cancel
          </button>
          <button type="button" onClick={onSubmit} className="rounded-full bg-quest-teal px-4 py-2 font-bold text-white">
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
