const { environment } = require('../../core/environment');

const baseProject = {
    projectTypeKey: "software",
    projectTemplateKey: "com.pyxis.greenhopper.jira:gh-simplified-agility-kanban",
    description: `Project for tests`,
    assigneeType: "PROJECT_LEAD",
    avatarId: 10200,
    leadAccountId: environment.account_id
};

module.exports = { baseProject };