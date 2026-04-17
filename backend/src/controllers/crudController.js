const crudModel = require("../models/crudModel");

function createCrudController(config) {
  return {
    getAll: async (req, res, next) => {
      try {
        const data = await crudModel.list(config.procedures.getAll);
        res.json({ success: true, data });
      } catch (error) {
        next(error);
      }
    },

    getById: async (req, res, next) => {
      try {
        const rows = await crudModel.getById(
          config.procedures.getById,
          config.id.name,
          config.id.type,
          req.params.id
        );

        if (!rows || rows.length === 0) {
          return res.status(404).json({ success: false, message: `${config.label} not found` });
        }

        return res.json({ success: true, data: rows[0] });
      } catch (error) {
        return next(error);
      }
    },

    create: async (req, res, next) => {
      try {
        const created = await crudModel.create(config.procedures.create, config.createParams, req.body);
        return res.status(201).json({ success: true, data: created[0] || null, message: `${config.label} created` });
      } catch (error) {
        return next(error);
      }
    },

    update: async (req, res, next) => {
      try {
        const payload = { ...req.body, [config.id.source || config.id.name]: Number(req.params.id) };
        await crudModel.update(config.procedures.update, config.updateParams, payload);
        return res.json({ success: true, message: `${config.label} updated` });
      } catch (error) {
        return next(error);
      }
    },

    remove: async (req, res, next) => {
      try {
        const payload = { [config.id.source || config.id.name]: Number(req.params.id) };
        await crudModel.remove(config.procedures.remove, config.deleteParams, payload);
        return res.json({ success: true, message: `${config.label} deleted` });
      } catch (error) {
        return next(error);
      }
    }
  };
}

module.exports = { createCrudController };
