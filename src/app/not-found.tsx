export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-quest-sky p-8">
      <div className="rounded-[28px] border border-quest-stroke bg-white/85 px-8 py-10 text-center shadow-card">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-quest-teal">Questify Tracker</p>
        <h1 className="mt-3 text-4xl font-black text-quest-navy">Page not found</h1>
        <p className="mt-3 max-w-md text-sm leading-6 text-quest-muted">
          This route has not been mapped yet. Head back to the main quest board and keep exploring.
        </p>
      </div>
    </div>
  );
}
