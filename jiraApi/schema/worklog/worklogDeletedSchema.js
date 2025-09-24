const Joi = require('joi');

const deletedWorklogSchema = Joi.object({
  since: Joi.number().integer().required(),
  values: Joi.array().items(
    Joi.object({
      worklogId: Joi.alternatives().try(Joi.string(), Joi.number()).required(),
      issueId: Joi.alternatives().try(Joi.string(), Joi.number()).optional(),
      deletedTime: Joi.number().integer().optional(),
      updatedTime: Joi.number().integer().optional(),
    }).unknown(true)
  ).required(),
  maxResults: Joi.number().integer().optional(), // Agora opcional
  nextPage: Joi.string().uri().optional()
}).unknown(true);

module.exports = deletedWorklogSchema;
