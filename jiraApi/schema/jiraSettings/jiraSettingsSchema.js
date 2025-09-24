const Joi = require("joi");

const applicationPropertiesSchema = Joi.object({
  id: Joi.string().required(),
  key: Joi.string().required(),
  name: Joi.string().required(),
  desc: Joi.string().optional(),
  type: Joi.string().required(),
  defaultValue: Joi.any().optional(),
  value: Joi.any().optional(),
  allowedValues: Joi.array().items(Joi.any()).optional(),
  editable: Joi.boolean().optional()
}).unknown(true);

module.exports = {
  applicationPropertiesSchema
};
