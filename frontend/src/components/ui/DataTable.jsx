function formatCell(value) {
  if (value === null || value === undefined) return "-";
  return String(value);
}

function DataTable({ columns, rows, onEdit, onDelete, rowKey, enableEdit = true, enableDelete = true }) {
  const showActions = enableEdit || enableDelete;
  return (
    <div className="overflow-hidden rounded-2xl border border-campus-700 bg-campus-800/80 shadow-glow">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-campus-700/70 text-left text-slate-200">
            <tr>
              {columns.map((column) => (
                <th key={column.key} className="px-4 py-3 font-semibold">
                  {column.label}
                </th>
              ))}
              {showActions && <th className="px-4 py-3 font-semibold">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td className="px-4 py-8 text-center text-slate-300" colSpan={columns.length + (showActions ? 1 : 0)}>
                  No records found
                </td>
              </tr>
            ) : (
              rows.map((row, index) => (
                <tr key={row[rowKey] ?? `${rowKey}-${index}`} className="border-t border-campus-700/60">
                  {columns.map((column) => (
                    <td key={column.key} className="px-4 py-3 text-slate-100">
                      {formatCell(row[column.key])}
                    </td>
                  ))}
                  {showActions && (
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        {enableEdit && (
                          <button
                            type="button"
                            onClick={() => onEdit(row)}
                            className="rounded-lg bg-campus-500 px-3 py-1 text-xs font-semibold text-white hover:bg-campus-300 hover:text-campus-900"
                          >
                            Edit
                          </button>
                        )}
                        {enableDelete && (
                          <button
                            type="button"
                            onClick={() => onDelete(row)}
                            className="rounded-lg bg-rose-500 px-3 py-1 text-xs font-semibold text-white hover:bg-rose-400"
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DataTable;
