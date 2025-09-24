const Joi = require('joi');

const issueSchema = Joi.object({
    key: Joi.string().required(),
    fields: Joi.object({
        project: Joi.object({
            key: Joi.string().required(),
            self: Joi.string().uri().optional(),
            id: Joi.string().optional(),
            name: Joi.string().optional(),
            projectTypeKey: Joi.string().optional(),
            avatarUrls: Joi.object().optional()
        }).unknown(true).required(),
        summary: Joi.string().required(),
        issuetype: Joi.object({
            self: Joi.string().uri().optional(),
            id: Joi.string().optional(),
            description: Joi.string().optional(),
            iconUrl: Joi.string().uri().optional(),
            name: Joi.string().valid("Task", "Tarefa").required(),
            entityId: Joi.string().optional(),
            subtask: Joi.boolean().optional(),
            avatarId: Joi.number().optional(),
            hierarchyLevel: Joi.number().optional()
        }).unknown(true).required(),
        components: Joi.array().optional(),
        statuscategorychangedate: Joi.string().optional()
    }).unknown(true).required()
}).unknown(true);

module.exports = issueSchema;
