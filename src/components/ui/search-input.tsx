type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export function SearchInput({ value, onChange, placeholder = "Search" }: SearchInputProps) {
  return (
    <input
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      aria-label={placeholder}
      className="min-w-0 w-full rounded-full border border-quest-stroke bg-white px-4 py-3 text-sm text-quest-navy outline-none transition focus:border-quest-teal"
    />
  );
}
