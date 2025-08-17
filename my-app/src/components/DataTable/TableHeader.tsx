import type { Column } from "./DataTable";

interface TableHeaderProps<T> {
  columns: Column<T>[];
  sortKey: string | null;
  sortOrder: "asc" | "desc";
  selectable: boolean;
  onSort: (col: Column<T>) => void;
}

const TableHeader = <T,>({
  columns,
  sortKey,
  sortOrder,
  selectable,
  onSort,
}: TableHeaderProps<T>) => {
  return (
    <thead className="bg-gray-100">
      <tr>
        {selectable && <th className="px-4 py-2">Select</th>}
        {columns.map((col) => (
          <th
            key={col.key}
            onClick={() => col.sortable && onSort(col)}
            className={`px-4 py-2 cursor-${col.sortable ? "pointer" : "default"}`}
          >
            {col.title}
            {col.sortable && sortKey === col.key && (
              <span>{sortOrder === "asc" ? " 🔼" : " 🔽"}</span>
            )}
          </th>
        ))}
      </tr>
    </thead>
  );
};

export default TableHeader;
