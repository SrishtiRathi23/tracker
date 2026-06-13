"use client";

import { Field, inputClassName } from "@/components/ui/inline-form";

export type FieldOption = { label: string; value: string };

export type FieldSchema = {
  key: string;
  label: string;
  type?: "text" | "textarea" | "number" | "date" | "checkbox" | "select";
  options?: FieldOption[];
  placeholder?: string;
};

type FieldRendererProps = {
  schema: FieldSchema;
  value: unknown;
  onChange: (key: string, value: unknown) => void;
};

export function FieldRenderer({ schema, value, onChange }: FieldRendererProps) {
  const currentValue = typeof value === "boolean" ? String(value) : String(value ?? "");

  if (schema.type === "checkbox") {
    return (
      <label className="flex items-center gap-3 rounded-2xl border border-quest-stroke bg-white px-4 py-3">
        <input
          type="checkbox"
          checked={Boolean(value)}
          onChange={(event) => onChange(schema.key, event.target.checked)}
        />
        <span className="font-bold text-quest-navy">{schema.label}</span>
      </label>
    );
  }

  if (schema.type === "textarea") {
    return (
      <Field label={schema.label}>
        <textarea
          className={`${inputClassName} min-h-[112px]`}
          value={currentValue}
          placeholder={schema.placeholder}
          onChange={(event) => onChange(schema.key, event.target.value)}
        />
      </Field>
    );
  }

  if (schema.type === "select") {
    return (
      <Field label={schema.label}>
        <select className={inputClassName} value={currentValue} onChange={(event) => onChange(schema.key, event.target.value)}>
          <option value="">Select</option>
          {schema.options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </Field>
    );
  }

  return (
    <Field label={schema.label}>
      <input
        className={inputClassName}
        type={schema.type === "number" ? "number" : schema.type === "date" ? "date" : "text"}
        value={currentValue}
        placeholder={schema.placeholder}
        onChange={(event) =>
          onChange(schema.key, schema.type === "number" ? (event.target.value ? Number(event.target.value) : "") : event.target.value)
        }
      />
    </Field>
  );
}
