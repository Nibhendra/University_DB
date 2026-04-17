const { createCrudController } = require("./crudController");
const { moduleConfigs } = require("../config/moduleConfigs");

const moduleControllers = {
  colleges: createCrudController(moduleConfigs.colleges),
  departments: createCrudController(moduleConfigs.departments),
  courses: createCrudController(moduleConfigs.courses),
  faculties: createCrudController(moduleConfigs.faculties),
  students: createCrudController(moduleConfigs.students),
  progressReports: createCrudController(moduleConfigs.progressReports)
};

module.exports = { moduleControllers };
