import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { customApi } from "../api/crudApi";
import DataTable from "../components/ui/DataTable";

function FacultyCourseMappingsPage() {
  const [rows, setRows] = useState([]);
  const [formData, setFormData] = useState({ FacultyID: "", CourseNo: "" });
  const [search, setSearch] = useState("");

  const fetchRows = async () => {
    try {
      const data = await customApi.list("/faculty-course-mappings");
      setRows(data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load mappings");
    }
  };

  useEffect(() => {
    fetchRows();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await customApi.create("/faculty-course-mappings", {
        FacultyID: Number(formData.FacultyID),
        CourseNo: Number(formData.CourseNo)
      });
      toast.success("Mapping created");
      setFormData({ FacultyID: "", CourseNo: "" });
      fetchRows();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create mapping");
    }
  };

  const filteredRows = useMemo(() => {
    const keyword = search.toLowerCase();
    return rows.filter((row) => Object.values(row).some((value) => String(value).toLowerCase().includes(keyword)));
  }, [rows, search]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-3xl text-slate-100">Faculty-Course Mapping</h2>
          <p className="text-slate-300">Many-to-many bridge between lecturers and courses</p>
        </div>
        <input
          type="text"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search mappings"
          className="rounded-xl border border-campus-700 bg-campus-800 px-3 py-2 text-sm text-slate-100 outline-none ring-accent-500 focus:ring"
        />
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-3 rounded-2xl border border-campus-700 bg-campus-800/80 p-5 shadow-glow md:grid-cols-3">
        <input
          type="number"
          value={formData.FacultyID}
          onChange={(event) => setFormData((prev) => ({ ...prev, FacultyID: event.target.value }))}
          className="rounded-xl border border-campus-700 bg-campus-900/70 px-3 py-2 text-slate-100 outline-none ring-accent-500 focus:ring"
          placeholder="Faculty ID"
          required
        />
        <input
          type="number"
          value={formData.CourseNo}
          onChange={(event) => setFormData((prev) => ({ ...prev, CourseNo: event.target.value }))}
          className="rounded-xl border border-campus-700 bg-campus-900/70 px-3 py-2 text-slate-100 outline-none ring-accent-500 focus:ring"
          placeholder="Course No"
          required
        />
        <button type="submit" className="rounded-xl bg-accent-500 px-4 py-2 font-semibold text-campus-900 hover:bg-accent-600">
          Add Mapping
        </button>
      </form>

      <DataTable
        rowKey="CourseNo"
        rows={filteredRows}
        columns={[
          { key: "FacultyID", label: "Faculty ID" },
          { key: "FacultyName", label: "Faculty" },
          { key: "CourseNo", label: "Course No" },
          { key: "CourseTitle", label: "Course" }
        ]}
        onEdit={() => {}}
        enableEdit={false}
        onDelete={async (row) => {
          const confirmed = window.confirm("Delete this mapping?");
          if (!confirmed) return;
          try {
            await customApi.remove(`/faculty-course-mappings/${row.FacultyID}/${row.CourseNo}`);
            toast.success("Mapping removed");
            fetchRows();
          } catch (error) {
            toast.error(error.response?.data?.message || "Failed to delete mapping");
          }
        }}
      />
    </div>
  );
}

export default FacultyCourseMappingsPage;
