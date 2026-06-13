type EmptyStateProps = {
  title: string;
  description: string;
};

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="rounded-[24px] border border-dashed border-quest-stroke bg-white/65 px-6 py-10 text-center">
      <h3 className="text-lg font-black text-quest-navy">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-quest-muted">{description}</p>
    </div>
  );
}
