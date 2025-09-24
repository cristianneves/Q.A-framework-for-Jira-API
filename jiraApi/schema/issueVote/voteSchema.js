const Joi = require('joi');

const voterSchema = Joi.object({
  self: Joi.string().uri().required(),
  accountId: Joi.string().required(),
  avatarUrls: Joi.object().required(),
  displayName: Joi.string().required(),
  active: Joi.boolean().required()
});

module.exports = { voterSchema };
