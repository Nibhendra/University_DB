const { body, param } = require("express-validator");

const idParam = [param("id").isInt({ min: 1 }).withMessage("ID must be a positive integer")];

const collegeRules = [
  body("CollegeName").trim().notEmpty().withMessage("CollegeName is required"),
  body("Address").trim().notEmpty().withMessage("Address is required")
];

const departmentRules = [
  body("DepartmentName").trim().notEmpty(),
  body("ContactNumber").trim().notEmpty(),
  body("HeadOfDepartment").trim().notEmpty(),
  body("CollegeID").isInt({ min: 1 })
];

const courseRules = [
  body("CourseTitle").trim().notEmpty(),
  body("Year").isInt({ min: 1, max: 8 }),
  body("DepartmentID").isInt({ min: 1 })
];

const facultyRules = [
  body("Name").trim().notEmpty(),
  body("Designation").trim().notEmpty(),
  body("Qualification").trim().notEmpty(),
  body("Address").trim().notEmpty(),
  body("ContactNumber").trim().notEmpty(),
  body("CollegeID").isInt({ min: 1 })
];

const studentRules = [
  body("Name").trim().notEmpty(),
  body("Year").isInt({ min: 1, max: 8 }),
  body("ContactNumber").trim().notEmpty(),
  body("Address").trim().notEmpty(),
  body("DepartmentID").isInt({ min: 1 })
];

const progressRules = [
  body("StudentID").isInt({ min: 1 }),
  body("Year").isInt({ min: 1, max: 8 }),
  body("Grade").trim().notEmpty(),
  body("Rank").isInt({ min: 1 })
];

const contactRules = [
  body("CollegeID").isInt({ min: 1 }),
  body("ContactNumber").trim().notEmpty()
];

const mappingRules = [
  body("FacultyID").isInt({ min: 1 }),
  body("CourseNo").isInt({ min: 1 })
];

module.exports = {
  idParam,
  collegeRules,
  departmentRules,
  courseRules,
  facultyRules,
  studentRules,
  progressRules,
  contactRules,
  mappingRules
};
