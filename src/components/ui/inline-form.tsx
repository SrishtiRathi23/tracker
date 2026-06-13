type InlineFormProps = {
  children: React.ReactNode;
};

export function InlineForm({ children }: InlineFormProps) {
  return <div className="grid gap-3 rounded-[24px] border border-quest-stroke bg-white/70 p-4 md:grid-cols-2">{children}</div>;
}

type FieldProps = {
  label: string;
  children: React.ReactNode;
  className?: string;
};

export function Field({ label, children, className }: FieldProps) {
  return (
    <label className={className}>
      <span className="mb-2 block text-sm font-bold text-quest-navy">{label}</span>
      {children}
    </label>
  );
}

export const inputClassName =
  "w-full rounded-2xl border border-quest-stroke bg-white px-4 py-3 text-sm text-quest-navy outline-none transition focus:border-quest-teal";
