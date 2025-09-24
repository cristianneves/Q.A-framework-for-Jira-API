const Joi = require('joi');

const changelogSchema = Joi.object({
    self: Joi.string().uri().required(),
    maxResults: Joi.number().required(),
    startAt: Joi.number().required(),
    total: Joi.number().required(),
    isLast: Joi.boolean().required(),
    values: Joi.array().required()
}).unknown(true);

module.exports = changelogSchema;
