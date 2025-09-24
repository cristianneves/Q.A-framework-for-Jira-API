const Joi = require('joi');

const worklogSchema = Joi.object({
  worklogs: Joi.array().items(Joi.object({
    id: Joi.string().required(),
    author: Joi.object({
      self: Joi.string().uri().optional(),
      accountId: Joi.string().required()
    }).required(),
    timeSpent: Joi.string().required(),
    started: Joi.string().required(),
    startAt: Joi.date().optional(),
  })).required()
}).unknown(true);

module.exports = worklogSchema;
