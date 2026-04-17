import ModulePage from "../ModulePage";

function FacultiesPage() {
  return (
    <ModulePage
      title="Faculty Management"
      resource="faculties"
      rowKey="FacultyID"
      sortBy="Name"
      fields={[
        { name: "Name", label: "Faculty Name" },
        { name: "Designation", label: "Designation" },
        { name: "Qualification", label: "Qualification" },
        { name: "Address", label: "Address" },
        { name: "ContactNumber", label: "Contact Number" },
        { name: "CollegeID", label: "College ID", type: "number" }
      ]}
      columns={[
        { key: "FacultyID", label: "Faculty ID" },
        { key: "Name", label: "Name" },
        { key: "Designation", label: "Designation" },
        { key: "Qualification", label: "Qualification" },
        { key: "ContactNumber", label: "Contact" },
        { key: "CollegeID", label: "College ID" },
        { key: "CollegeName", label: "College Name" }
      ]}
    />
  );
}

export default FacultiesPage;
