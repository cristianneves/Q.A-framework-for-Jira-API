const Joi = require('joi');

const filterSchema = Joi.object({
    id: Joi.string().required(),
    name: Joi.string().required(),
    description: Joi.string().required(),
    jql: Joi.string().required(),
    owner: Joi.object({
        accountId: Joi.string().required(),
        displayName: Joi.string().required()
    }).unknown().required(),
}).unknown(); 

module.exports = { filterSchema };


