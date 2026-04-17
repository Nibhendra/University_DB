const express = require("express");
const { validate } = require("../middlewares/validateMiddleware");
const { moduleControllers } = require("../controllers/moduleControllers");
const { extraController } = require("../controllers/extraController");
const { createCrudRouter } = require("./crudRouteFactory");
const {
  collegeRules,
  departmentRules,
  courseRules,
  facultyRules,
  studentRules,
  progressRules,
  contactRules,
  mappingRules
} = require("./validators");

const router = express.Router();

router.use("/colleges", createCrudRouter(moduleControllers.colleges, collegeRules));
router.use("/departments", createCrudRouter(moduleControllers.departments, departmentRules));
router.use("/courses", createCrudRouter(moduleControllers.courses, courseRules));
router.use("/faculties", createCrudRouter(moduleControllers.faculties, facultyRules));
router.use("/students", createCrudRouter(moduleControllers.students, studentRules));
router.use("/progress-reports", createCrudRouter(moduleControllers.progressReports, progressRules));

router.get("/college-contacts/:collegeId", extraController.getCollegeContacts);
router.post("/college-contacts", contactRules, validate, extraController.addCollegeContact);
router.delete("/college-contacts/:contactId", extraController.deleteCollegeContact);

router.get("/faculty-course-mappings", extraController.getMappings);
router.post("/faculty-course-mappings", mappingRules, validate, extraController.createMapping);
router.delete("/faculty-course-mappings/:facultyId/:courseNo", extraController.deleteMapping);

router.get("/reports/student-progress", extraController.getStudentProgressPage);
router.get("/reports/faculty-teaching-load", extraController.getFacultyTeachingLoadPage);

module.exports = router;
