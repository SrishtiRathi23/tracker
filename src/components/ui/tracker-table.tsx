type TrackerTableColumn<T> = {
  key: string;
  header: string;
  render: (item: T) => React.ReactNode;
};

type TrackerTableProps<T> = {
  items: T[];
  columns: TrackerTableColumn<T>[];
};

export function TrackerTable<T>({ items, columns }: TrackerTableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-[24px] border border-quest-stroke bg-white/80">
      <table className="min-w-full text-left">
        <thead>
          <tr className="border-b border-quest-stroke">
            {columns.map((column) => (
              <th key={column.key} className="px-4 py-3 text-xs font-black uppercase tracking-[0.18em] text-quest-muted">
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr key={index} className="border-b border-quest-stroke/60 last:border-b-0">
              {columns.map((column) => (
                <td key={column.key} className="px-4 py-3 text-sm text-quest-navy">
                  {column.render(item)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
