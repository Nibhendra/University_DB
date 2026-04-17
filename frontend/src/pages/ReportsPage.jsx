import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { customApi } from "../api/crudApi";
import DataTable from "../components/ui/DataTable";

function ReportsPage() {
  const [studentProgressRows, setStudentProgressRows] = useState([]);
  const [facultyLoadRows, setFacultyLoadRows] = useState([]);

  useEffect(() => {
    const loadReports = async () => {
      try {
        const [progress, load] = await Promise.all([
          customApi.list("/reports/student-progress"),
          customApi.list("/reports/faculty-teaching-load")
        ]);
        setStudentProgressRows(progress);
        setFacultyLoadRows(load);
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to load report pages");
      }
    };

    loadReports();
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-3xl text-slate-100">Joined Report Pages</h2>
        <p className="text-slate-300">SQL join based report tables for management analytics</p>
      </div>

      <section className="space-y-3">
        <h3 className="font-display text-2xl text-accent-500">Student Progress Report</h3>
        <DataTable
          rowKey="ReportID"
          rows={studentProgressRows}
          columns={[
            { key: "StudentID", label: "Student ID" },
            { key: "StudentName", label: "Student Name" },
            { key: "DepartmentName", label: "Department" },
            { key: "CollegeName", label: "College" },
            { key: "ReportYear", label: "Year" },
            { key: "Grade", label: "Grade" },
            { key: "Rank", label: "Rank" }
          ]}
          onEdit={() => {}}
          onDelete={() => {}}
          enableEdit={false}
          enableDelete={false}
        />
      </section>

      <section className="space-y-3">
        <h3 className="font-display text-2xl text-accent-500">Faculty Teaching Load</h3>
        <DataTable
          rowKey="CourseNo"
          rows={facultyLoadRows}
          columns={[
            { key: "FacultyID", label: "Faculty ID" },
            { key: "FacultyName", label: "Faculty" },
            { key: "Designation", label: "Designation" },
            { key: "CollegeName", label: "College" },
            { key: "CourseNo", label: "Course No" },
            { key: "CourseTitle", label: "Course" },
            { key: "DepartmentName", label: "Department" }
          ]}
          onEdit={() => {}}
          onDelete={() => {}}
          enableEdit={false}
          enableDelete={false}
        />
      </section>
    </div>
  );
}

export default ReportsPage;
