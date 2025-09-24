const Joi = require('joi');

const commentSchema = Joi.object({
  self: Joi.string().uri().required(),
  id: Joi.string().required(),
  body: Joi.object({
    type: Joi.string().valid("doc").required(),
    version: Joi.number().required(),
    content: Joi.array().items(
      Joi.object({
        type: Joi.string().valid("paragraph").required(),
        content: Joi.array().items(
          Joi.object({
            type: Joi.string().valid("text").required(),
            text: Joi.string().required()
          }).required()
        ).required()
      }).required()
    ).required()
  }).required(),
  author: Joi.object().optional(),
  updateAuthor: Joi.object().optional(),
  created: Joi.string().isoDate().optional(),
  updated: Joi.string().isoDate().optional(),
  jsdPublic: Joi.boolean().optional()
});

module.exports = { commentSchema };
