const Joi = require("joi");

const projectCategorySchema = Joi.object({
  id: Joi.string().required(),
  name: Joi.string().required(),
  description: Joi.string().optional(),
  self: Joi.string().uri().required(),
});

const projectCategoryArraySchema = Joi.array().items(projectCategorySchema);

module.exports = {
  projectCategorySchema,
  projectCategoryArraySchema,
};
