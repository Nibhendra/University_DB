import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { crudApi } from "../api/crudApi";
import DataTable from "../components/ui/DataTable";
import EntityForm from "../components/ui/EntityForm";

function ModulePage({ title, resource, rowKey, fields, columns, sortBy }) {
  const [rows, setRows] = useState([]);
  const [formData, setFormData] = useState({});
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState(sortBy || columns[0]?.key);

  const fetchRows = async () => {
    try {
      const data = await crudApi.list(resource);
      setRows(data);
    } catch (error) {
      toast.error(error.response?.data?.message || `Failed to load ${title}`);
    }
  };

  useEffect(() => {
    fetchRows();
  }, []);

  const resetForm = () => {
    setFormData({});
    setEditId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      if (editId) {
        await crudApi.update(resource, editId, formData);
        toast.success(`${title} updated`);
      } else {
        await crudApi.create(resource, formData);
        toast.success(`${title} added`);
      }
      resetForm();
      fetchRows();
    } catch (error) {
      toast.error(error.response?.data?.message || `Failed to save ${title}`);
    }
  };

  const handleDelete = async (row) => {
    const confirmed = window.confirm("Delete this record?");
    if (!confirmed) return;

    try {
      await crudApi.remove(resource, row[rowKey]);
      toast.success(`${title} deleted`);
      fetchRows();
    } catch (error) {
      toast.error(error.response?.data?.message || `Failed to delete ${title}`);
    }
  };

  const filteredRows = useMemo(() => {
    const keyword = search.toLowerCase();
    return rows
      .filter((row) =>
        Object.values(row).some((value) => String(value ?? "").toLowerCase().includes(keyword))
      )
      .sort((a, b) => {
        const aValue = a[sortField];
        const bValue = b[sortField];
        return String(aValue).localeCompare(String(bValue), undefined, { numeric: true });
      });
  }, [rows, search, sortField]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-3xl text-slate-100">{title}</h2>
          <p className="text-slate-300">Manage records with complete CRUD operations</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search all fields"
            className="rounded-xl border border-campus-700 bg-campus-800 px-3 py-2 text-sm text-slate-100 outline-none ring-accent-500 focus:ring"
          />
          <select
            value={sortField}
            onChange={(event) => setSortField(event.target.value)}
            className="rounded-xl border border-campus-700 bg-campus-800 px-3 py-2 text-sm text-slate-100 outline-none ring-accent-500 focus:ring"
          >
            {columns.map((column) => (
              <option key={column.key} value={column.key}>
                Sort by {column.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <EntityForm
        fields={fields}
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        editMode={Boolean(editId)}
        onCancel={resetForm}
      />

      <DataTable
        columns={columns}
        rows={filteredRows}
        rowKey={rowKey}
        onEdit={(row) => {
          setEditId(row[rowKey]);
          setFormData(row);
        }}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default ModulePage;
