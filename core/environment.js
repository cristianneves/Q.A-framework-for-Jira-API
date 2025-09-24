const configuration = require("../config/config.json");
const environments = require("../config/env.json");

const environment = environments[configuration.environment];

module.exports = { configuration, environment };