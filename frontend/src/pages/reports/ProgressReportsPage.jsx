import ModulePage from "../ModulePage";

function ProgressReportsPage() {
  return (
    <ModulePage
      title="Progress Report Management"
      resource="progress-reports"
      rowKey="ReportID"
      sortBy="ReportID"
      fields={[
        { name: "StudentID", label: "Student ID", type: "number" },
        { name: "Year", label: "Year", type: "number" },
        { name: "Grade", label: "Grade" },
        { name: "Rank", label: "Rank", type: "number" }
      ]}
      columns={[
        { key: "ReportID", label: "Report ID" },
        { key: "StudentID", label: "Student ID" },
        { key: "StudentName", label: "Student Name" },
        { key: "Year", label: "Year" },
        { key: "Grade", label: "Grade" },
        { key: "Rank", label: "Rank" }
      ]}
    />
  );
}

export default ProgressReportsPage;
