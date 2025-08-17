import type { Column } from "./DataTable";

interface TableRowProps<T> {
  row: T;
  columns: Column<T>[];
  selectable: boolean;
  isSelected: boolean;
  onSelect: (row: T) => void;
}

const TableRow = <T extends { id: string | number }>({
  row,
  columns,
  selectable,
  isSelected,
  onSelect,
}: TableRowProps<T>) => {
  return (
    <tr className="border-t hover:bg-gray-50 transition">
      {selectable && (
        <td className="px-4 py-2">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={() => onSelect(row)}
          />
        </td>
      )}
      {columns.map((col) => (
        <td key={col.key} className="px-4 py-2">
          {String(row[col.dataIndex])}
        </td>
      ))}
    </tr>
  );
};

export default TableRow;
