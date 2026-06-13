type MascotProps = {
  size?: "sm" | "md" | "lg";
  withLaptop?: boolean;
};

const sizes = {
  sm: "h-24 w-24",
  md: "h-40 w-40",
  lg: "h-56 w-56"
};

export function Mascot({ size = "md", withLaptop = false }: MascotProps) {
  return (
    <div className={`relative ${sizes[size]}`}>
      {withLaptop ? (
        <div className="absolute bottom-3 left-1/2 h-10 w-24 -translate-x-1/2 rounded-2xl border border-slate-200 bg-slate-100 shadow-md" />
      ) : null}
      <div className="absolute inset-x-6 bottom-0 h-8 rounded-full bg-lime-300/70 blur-sm" />
      <div className="absolute inset-x-6 bottom-2 top-7 rounded-[44%] bg-[#7DD35C]" />
      <div className="absolute left-9 top-4 h-24 w-24 rounded-full bg-[#8CDD68]" />
      <div className="absolute left-16 top-[3.1rem] h-10 w-12 rounded-b-[50%] rounded-t-[42%] bg-[#FFE08B]" />
      <div className="absolute right-5 top-6 h-7 w-5 rounded-full bg-[#1B7F53]" />
      <div className="absolute right-10 top-2 h-8 w-6 rounded-full bg-[#167A4B]" />
      <div className="absolute right-3 top-12 h-6 w-5 rounded-full bg-[#1E8D59]" />
      <div className="absolute left-11 top-11 h-3.5 w-3.5 rounded-full bg-slate-900" />
      <div className="absolute left-20 top-11 h-3.5 w-3.5 rounded-full bg-slate-900" />
      <div className="absolute left-[3.45rem] top-[3.05rem] h-1.5 w-1.5 rounded-full bg-white" />
      <div className="absolute left-[5.7rem] top-[3.05rem] h-1.5 w-1.5 rounded-full bg-white" />
      <div className="absolute left-[5.75rem] top-[4.35rem] h-4 w-4 rounded-full bg-[#FF9FA0]" />
      <div className="absolute left-[3.85rem] top-[4.55rem] h-2 w-7 rounded-b-full border-b-[3px] border-slate-900" />
      <div className="absolute left-6 top-[5.1rem] h-8 w-4 -rotate-12 rounded-full bg-[#8CDD68]" />
      <div className="absolute right-6 top-[5.1rem] h-8 w-4 rotate-12 rounded-full bg-[#8CDD68]" />
      <div className="absolute left-10 bottom-2 h-10 w-4 rounded-full bg-[#7DD35C]" />
      <div className="absolute left-[5.2rem] bottom-2 h-10 w-4 rounded-full bg-[#7DD35C]" />
      <div className="absolute left-9 bottom-0 h-3 w-6 rounded-full bg-white shadow-sm" />
      <div className="absolute left-[5rem] bottom-0 h-3 w-6 rounded-full bg-white shadow-sm" />
      <div className="absolute bottom-6 right-0 h-10 w-14 rotate-[-18deg] rounded-full border-b-[8px] border-r-[8px] border-[#2D955A]" />
    </div>
  );
}
