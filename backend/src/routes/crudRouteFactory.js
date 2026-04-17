const express = require("express");
const { validate } = require("../middlewares/validateMiddleware");

function createCrudRouter(controller, rules) {
  const router = express.Router();

  router.get("/", controller.getAll);
  router.get("/:id", controller.getById);
  router.post("/", rules, validate, controller.create);
  router.put("/:id", rules, validate, controller.update);
  router.delete("/:id", controller.remove);

  return router;
}

module.exports = { createCrudRouter };
