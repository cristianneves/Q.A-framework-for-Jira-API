const Joi = require('joi');

const worklogPostSchema = Joi.object({
  id: Joi.string().required(),
  author: Joi.object({
    self: Joi.string().uri().optional(),
    accountId: Joi.string().required(),
    emailAddress: Joi.string().email().optional(),
    avatarUrls: Joi.object().optional(),
    displayName: Joi.string().optional(),
    active: Joi.boolean().optional(),
    timeZone: Joi.string().optional(),
    accountType: Joi.string().optional()  // Permite o campo accountType
  }).required(),
  timeSpent: Joi.string().required(),
  started: Joi.string().required(),
  startAt: Joi.date().optional(),
}).unknown(true);

module.exports = worklogPostSchema;
