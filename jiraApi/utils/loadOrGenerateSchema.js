const fs = require('fs');
const path = require('path');
const generateSchema = require('generate-schema');
const AjvDraft04 = require('ajv-draft-04');
const ajv = new AjvDraft04();

function loadOrGenerateSchema(jsonData, schemaFilePath, schemaName) {
    if (fs.existsSync(schemaFilePath)) {
        const schema = JSON.parse(fs.readFileSync(schemaFilePath, 'utf8'));
        return ajv.compile(schema);
    } else {
        const schema = generateSchema.json(schemaName, jsonData);
        const dir = path.dirname(schemaFilePath);
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

        fs.writeFileSync(schemaFilePath, JSON.stringify(schema, null, 2));
        return ajv.compile(schema);
    }
}

module.exports = { loadOrGenerateSchema };
