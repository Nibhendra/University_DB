import ModulePage from "../ModulePage";

function StudentsPage() {
  return (
    <ModulePage
      title="Student Management"
      resource="students"
      rowKey="StudentID"
      sortBy="Name"
      fields={[
        { name: "Name", label: "Student Name" },
        { name: "Year", label: "Year", type: "number" },
        { name: "ContactNumber", label: "Contact Number" },
        { name: "Address", label: "Address" },
        { name: "DepartmentID", label: "Department ID", type: "number" }
      ]}
      columns={[
        { key: "StudentID", label: "Student ID" },
        { key: "Name", label: "Name" },
        { key: "Year", label: "Year" },
        { key: "ContactNumber", label: "Contact" },
        { key: "Address", label: "Address" },
        { key: "DepartmentID", label: "Department ID" },
        { key: "DepartmentName", label: "Department Name" }
      ]}
    />
  );
}

export default StudentsPage;
