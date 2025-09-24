const Joi = require('joi');

const projectSchema = Joi.object({
  id: Joi.alternatives().try(Joi.string(), Joi.number()).required(),
  key: Joi.string().required(),
  name: Joi.string().required(),
  description: Joi.string().allow('').optional(),
  self: Joi.string().uri().required(),
  projectTypeKey: Joi.string().required(),
}).unknown();

module.exports = { projectSchema };
