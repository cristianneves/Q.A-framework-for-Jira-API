const Joi = require("joi");

const projectTypeSchema = Joi.object({
  key: Joi.string().required(),
  formattedKey: Joi.string().required(),
  descriptionI18nKey: Joi.string().optional(),
  icon: Joi.string().required(),
  color: Joi.string().optional(),
  description: Joi.string().optional(),
  displayName: Joi.string().optional(),
  organizationAssociated: Joi.boolean().optional(),
  teamManaged: Joi.boolean().optional(),
});

const projectTypeArraySchema = Joi.array().items(projectTypeSchema);

module.exports = {
  projectTypeSchema,
  projectTypeArraySchema,
};
