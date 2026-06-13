import { EmptyState } from "@/components/ui/empty-state";
import { FilterTabs } from "@/components/ui/filter-tabs";
import { SearchInput } from "@/components/ui/search-input";
import { SectionCard } from "@/components/ui/section-card";

type TrackerCrudPageProps = {
  title: string;
  description: string;
  search: string;
  onSearch: (value: string) => void;
  filterValue?: string;
  filterOptions?: string[];
  onFilterChange?: (value: string) => void;
  action?: React.ReactNode;
  emptyTitle: string;
  emptyDescription: string;
  children: React.ReactNode;
  hasItems: boolean;
};

export function TrackerCrudPage({
  title,
  description,
  search,
  onSearch,
  filterValue,
  filterOptions,
  onFilterChange,
  action,
  emptyTitle,
  emptyDescription,
  children,
  hasItems
}: TrackerCrudPageProps) {
  return (
    <SectionCard
      title={title}
      description={description}
      action={action}
    >
      <div className="mb-4 grid min-w-0 gap-3 lg:grid-cols-[minmax(0,1fr)_auto]">
        <SearchInput value={search} onChange={onSearch} placeholder={`Search ${title.toLowerCase()}`} />
        {filterOptions && filterValue && onFilterChange ? <FilterTabs value={filterValue} onChange={onFilterChange} options={filterOptions} /> : null}
      </div>
      {hasItems ? children : <EmptyState title={emptyTitle} description={emptyDescription} />}
    </SectionCard>
  );
}
