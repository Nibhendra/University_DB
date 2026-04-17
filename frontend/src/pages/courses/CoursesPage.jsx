import ModulePage from "../ModulePage";

function CoursesPage() {
  return (
    <ModulePage
      title="Course Management"
      resource="courses"
      rowKey="CourseNo"
      sortBy="CourseNo"
      fields={[
        { name: "CourseTitle", label: "Course Title" },
        { name: "Year", label: "Year", type: "number" },
        { name: "DepartmentID", label: "Department ID", type: "number" }
      ]}
      columns={[
        { key: "CourseNo", label: "Course No" },
        { key: "CourseTitle", label: "Course Title" },
        { key: "Year", label: "Year" },
        { key: "DepartmentID", label: "Department ID" },
        { key: "DepartmentName", label: "Department Name" }
      ]}
    />
  );
}

export default CoursesPage;
