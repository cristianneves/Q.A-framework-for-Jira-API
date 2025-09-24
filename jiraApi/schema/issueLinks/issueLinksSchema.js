const Joi = require('joi');

const issueLinkSchema = Joi.object({
  comment: Joi.object({
    body: Joi.object().required(),
    visibility: Joi.object({
      type: Joi.string().required(),
      value: Joi.string().required()
    }).required()
  }).required(),

  inwardIssue: Joi.object({
    key: Joi.string().required()
  }).required(),

  outwardIssue: Joi.object({
    key: Joi.string().required()
  }).required(),

  type: Joi.object({
    name: Joi.string().required()
  }).required()
});

module.exports = { issueLinkSchema };