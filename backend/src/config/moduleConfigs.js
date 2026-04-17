const { sql } = require("../models/crudModel");

const moduleConfigs = {
  colleges: {
    label: "College",
    id: { name: "CollegeID", source: "CollegeID", type: sql.Int },
    procedures: {
      getAll: "sp_GetColleges",
      getById: "sp_GetCollegeById",
      create: "sp_CreateCollege",
      update: "sp_UpdateCollege",
      remove: "sp_DeleteCollege"
    },
    createParams: [
      { name: "CollegeName", type: sql.NVarChar(150) },
      { name: "Address", type: sql.NVarChar(250) }
    ],
    updateParams: [
      { name: "CollegeID", type: sql.Int },
      { name: "CollegeName", type: sql.NVarChar(150) },
      { name: "Address", type: sql.NVarChar(250) }
    ],
    deleteParams: [{ name: "CollegeID", type: sql.Int }]
  },
  departments: {
    label: "Department",
    id: { name: "DepartmentID", source: "DepartmentID", type: sql.Int },
    procedures: {
      getAll: "sp_GetDepartments",
      getById: "sp_GetDepartmentById",
      create: "sp_CreateDepartment",
      update: "sp_UpdateDepartment",
      remove: "sp_DeleteDepartment"
    },
    createParams: [
      { name: "DepartmentName", type: sql.NVarChar(150) },
      { name: "ContactNumber", type: sql.NVarChar(20) },
      { name: "HeadOfDepartment", type: sql.NVarChar(120) },
      { name: "CollegeID", type: sql.Int }
    ],
    updateParams: [
      { name: "DepartmentID", type: sql.Int },
      { name: "DepartmentName", type: sql.NVarChar(150) },
      { name: "ContactNumber", type: sql.NVarChar(20) },
      { name: "HeadOfDepartment", type: sql.NVarChar(120) },
      { name: "CollegeID", type: sql.Int }
    ],
    deleteParams: [{ name: "DepartmentID", type: sql.Int }]
  },
  courses: {
    label: "Course",
    id: { name: "CourseNo", source: "CourseNo", type: sql.Int },
    procedures: {
      getAll: "sp_GetCourses",
      getById: "sp_GetCourseById",
      create: "sp_CreateCourse",
      update: "sp_UpdateCourse",
      remove: "sp_DeleteCourse"
    },
    createParams: [
      { name: "CourseTitle", type: sql.NVarChar(180) },
      { name: "Year", type: sql.Int },
      { name: "DepartmentID", type: sql.Int }
    ],
    updateParams: [
      { name: "CourseNo", type: sql.Int },
      { name: "CourseTitle", type: sql.NVarChar(180) },
      { name: "Year", type: sql.Int },
      { name: "DepartmentID", type: sql.Int }
    ],
    deleteParams: [{ name: "CourseNo", type: sql.Int }]
  },
  faculties: {
    label: "Faculty",
    id: { name: "FacultyID", source: "FacultyID", type: sql.Int },
    procedures: {
      getAll: "sp_GetFaculties",
      getById: "sp_GetFacultyById",
      create: "sp_CreateFaculty",
      update: "sp_UpdateFaculty",
      remove: "sp_DeleteFaculty"
    },
    createParams: [
      { name: "Name", type: sql.NVarChar(120) },
      { name: "Designation", type: sql.NVarChar(80) },
      { name: "Qualification", type: sql.NVarChar(120) },
      { name: "Address", type: sql.NVarChar(250) },
      { name: "ContactNumber", type: sql.NVarChar(20) },
      { name: "CollegeID", type: sql.Int }
    ],
    updateParams: [
      { name: "FacultyID", type: sql.Int },
      { name: "Name", type: sql.NVarChar(120) },
      { name: "Designation", type: sql.NVarChar(80) },
      { name: "Qualification", type: sql.NVarChar(120) },
      { name: "Address", type: sql.NVarChar(250) },
      { name: "ContactNumber", type: sql.NVarChar(20) },
      { name: "CollegeID", type: sql.Int }
    ],
    deleteParams: [{ name: "FacultyID", type: sql.Int }]
  },
  students: {
    label: "Student",
    id: { name: "StudentID", source: "StudentID", type: sql.Int },
    procedures: {
      getAll: "sp_GetStudents",
      getById: "sp_GetStudentById",
      create: "sp_CreateStudent",
      update: "sp_UpdateStudent",
      remove: "sp_DeleteStudent"
    },
    createParams: [
      { name: "Name", type: sql.NVarChar(120) },
      { name: "Year", type: sql.Int },
      { name: "ContactNumber", type: sql.NVarChar(20) },
      { name: "Address", type: sql.NVarChar(250) },
      { name: "DepartmentID", type: sql.Int }
    ],
    updateParams: [
      { name: "StudentID", type: sql.Int },
      { name: "Name", type: sql.NVarChar(120) },
      { name: "Year", type: sql.Int },
      { name: "ContactNumber", type: sql.NVarChar(20) },
      { name: "Address", type: sql.NVarChar(250) },
      { name: "DepartmentID", type: sql.Int }
    ],
    deleteParams: [{ name: "StudentID", type: sql.Int }]
  },
  progressReports: {
    label: "Progress Report",
    id: { name: "ReportID", source: "ReportID", type: sql.Int },
    procedures: {
      getAll: "sp_GetProgressReports",
      getById: "sp_GetProgressReportById",
      create: "sp_CreateProgressReport",
      update: "sp_UpdateProgressReport",
      remove: "sp_DeleteProgressReport"
    },
    createParams: [
      { name: "StudentID", type: sql.Int },
      { name: "Year", type: sql.Int },
      { name: "Grade", type: sql.NVarChar(5) },
      { name: "Rank", type: sql.Int }
    ],
    updateParams: [
      { name: "ReportID", type: sql.Int },
      { name: "StudentID", type: sql.Int },
      { name: "Year", type: sql.Int },
      { name: "Grade", type: sql.NVarChar(5) },
      { name: "Rank", type: sql.Int }
    ],
    deleteParams: [{ name: "ReportID", type: sql.Int }]
  }
};

module.exports = { moduleConfigs };
