import TableRow from "./TableRow";
import type { Column } from "./DataTable";

interface TableBodyProps<T> {
  data: T[];
  columns: Column<T>[];
  selectable: boolean;
  selectedRows: T[];
  onRowSelect: (row: T) => void;
}

const TableBody = <T extends { id: string | number }>({
  data,
  columns,
  selectable,
  selectedRows,
  onRowSelect,
}: TableBodyProps<T>) => {
  const selectedRowIds = new Set(selectedRows.map(row => row.id));
  
  return (
    <tbody>
      {data.map((row) => (
        <TableRow
          key={row.id}
          row={row}
          columns={columns}
          selectable={selectable}
          isSelected={selectedRowIds.has(row.id)}
          onSelect={onRowSelect}
        />
      ))}
    </tbody>
  );
};

export default TableBody;
