const { getPool, sql } = require("../config/db");

async function executeProcedure(procedureName, inputParams = []) {
  const pool = await getPool();
  const request = pool.request();

  inputParams.forEach((param) => {
    request.input(param.name, param.type, param.value);
  });

  return request.execute(procedureName);
}

module.exports = { executeProcedure, sql };
