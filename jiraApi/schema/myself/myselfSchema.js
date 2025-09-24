const Joi = require("joi");

const myselfSchema = Joi.object({
  self: Joi.string().uri().required(),
  key: Joi.string().required(),
  accountId: Joi.string().required(),
  accountType: Joi.string().valid("atlassian", "app").required(),
  name: Joi.string().optional(),
  emailAddress: Joi.string().email().optional(),
  avatarUrls: Joi.object({
    "48x48": Joi.string().uri().required(),
    "24x24": Joi.string().uri().required(),
    "16x16": Joi.string().uri().required(),
    "32x32": Joi.string().uri().required(),
  }).required(),
  displayName: Joi.string().required(),
  active: Joi.boolean().required(),
  timeZone: Joi.string().required(),
  locale: Joi.string().required(),
  groups: Joi.object({
    size: Joi.number().required(),
    items: Joi.array().items(
      Joi.object({
        name: Joi.string().required(),
        self: Joi.string().uri().required(),
      })
    ).required(),
  }).optional(),

  applicationRoles: Joi.object({
    size: Joi.number().required(),
    items: Joi.array().items(
      Joi.object({
        key: Joi.string().required(),
        name: Joi.string().required(),
        groups: Joi.array().items(Joi.string()).optional(),
      })
    ).required(),
  }).optional(),

  expand: Joi.string().optional(),
});

module.exports = { myselfSchema };