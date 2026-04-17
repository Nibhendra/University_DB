const { executeProcedure, sql } = require("../utils/dbExecutor");

const extraController = {
  getCollegeContacts: async (req, res, next) => {
    try {
      const result = await executeProcedure("sp_GetCollegeContacts", [
        { name: "CollegeID", type: sql.Int, value: Number(req.params.collegeId) }
      ]);
      res.json({ success: true, data: result.recordset });
    } catch (error) {
      next(error);
    }
  },

  addCollegeContact: async (req, res, next) => {
    try {
      const result = await executeProcedure("sp_AddCollegeContact", [
        { name: "CollegeID", type: sql.Int, value: req.body.CollegeID },
        { name: "ContactNumber", type: sql.NVarChar(20), value: req.body.ContactNumber }
      ]);
      res.status(201).json({ success: true, data: result.recordset[0] || null, message: "Contact added" });
    } catch (error) {
      next(error);
    }
  },

  deleteCollegeContact: async (req, res, next) => {
    try {
      await executeProcedure("sp_DeleteCollegeContact", [
        { name: "ContactID", type: sql.Int, value: Number(req.params.contactId) }
      ]);
      res.json({ success: true, message: "Contact deleted" });
    } catch (error) {
      next(error);
    }
  },

  getMappings: async (req, res, next) => {
    try {
      const result = await executeProcedure("sp_GetFacultyCourseMappings");
      res.json({ success: true, data: result.recordset });
    } catch (error) {
      next(error);
    }
  },

  createMapping: async (req, res, next) => {
    try {
      await executeProcedure("sp_CreateFacultyCourseMapping", [
        { name: "FacultyID", type: sql.Int, value: req.body.FacultyID },
        { name: "CourseNo", type: sql.Int, value: req.body.CourseNo }
      ]);
      res.status(201).json({ success: true, message: "Faculty-course mapping created" });
    } catch (error) {
      next(error);
    }
  },

  deleteMapping: async (req, res, next) => {
    try {
      await executeProcedure("sp_DeleteFacultyCourseMapping", [
        { name: "FacultyID", type: sql.Int, value: Number(req.params.facultyId) },
        { name: "CourseNo", type: sql.Int, value: Number(req.params.courseNo) }
      ]);
      res.json({ success: true, message: "Faculty-course mapping deleted" });
    } catch (error) {
      next(error);
    }
  },

  getStudentProgressPage: async (req, res, next) => {
    try {
      const result = await executeProcedure("sp_GetStudentProgressReportPage");
      res.json({ success: true, data: result.recordset });
    } catch (error) {
      next(error);
    }
  },

  getFacultyTeachingLoadPage: async (req, res, next) => {
    try {
      const result = await executeProcedure("sp_GetFacultyTeachingLoadPage");
      res.json({ success: true, data: result.recordset });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = { extraController };
