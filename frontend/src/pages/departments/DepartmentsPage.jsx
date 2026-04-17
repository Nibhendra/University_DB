import ModulePage from "../ModulePage";

function DepartmentsPage() {
  return (
    <ModulePage
      title="Department Management"
      resource="departments"
      rowKey="DepartmentID"
      sortBy="DepartmentName"
      fields={[
        { name: "DepartmentName", label: "Department Name" },
        { name: "ContactNumber", label: "Contact Number" },
        { name: "HeadOfDepartment", label: "Head of Department" },
        { name: "CollegeID", label: "College ID", type: "number" }
      ]}
      columns={[
        { key: "DepartmentID", label: "Department ID" },
        { key: "DepartmentName", label: "Department Name" },
        { key: "ContactNumber", label: "Contact Number" },
        { key: "HeadOfDepartment", label: "HOD" },
        { key: "CollegeID", label: "College ID" },
        { key: "CollegeName", label: "College Name" }
      ]}
    />
  );
}

export default DepartmentsPage;
