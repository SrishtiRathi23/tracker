type FilterTabsProps = {
  value: string;
  onChange: (value: string) => void;
  options: string[];
};

export function FilterTabs({ value, onChange, options }: FilterTabsProps) {
  return (
    <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold transition ${
            value === option
              ? "bg-quest-teal text-white shadow-soft"
              : "border border-quest-stroke bg-white text-quest-navy hover:border-quest-teal"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
