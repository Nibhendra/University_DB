const { executeProcedure, sql } = require("../utils/dbExecutor");

function buildParams(definitions, payload) {
  return definitions.map((def) => ({
    name: def.name,
    type: def.type,
    value: payload[def.source || def.name]
  }));
}

async function list(procedure) {
  const result = await executeProcedure(procedure);
  return result.recordset;
}

async function getById(procedure, idParamName, idType, idValue) {
  const result = await executeProcedure(procedure, [{ name: idParamName, type: idType, value: idValue }]);
  return result.recordset;
}

async function create(procedure, paramDefs, payload) {
  const result = await executeProcedure(procedure, buildParams(paramDefs, payload));
  return result.recordset;
}

async function update(procedure, paramDefs, payload) {
  await executeProcedure(procedure, buildParams(paramDefs, payload));
}

async function remove(procedure, paramDefs, payload) {
  await executeProcedure(procedure, buildParams(paramDefs, payload));
}

module.exports = { list, getById, create, update, remove, sql };
