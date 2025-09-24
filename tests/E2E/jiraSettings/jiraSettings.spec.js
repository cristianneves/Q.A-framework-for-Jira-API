const JiraSettingsService = require("../../../jiraApi/services/jiraSettingsService");
const { applicationPropertiesSchema } = require("../../../jiraApi/schema/jiraSettings/jiraSettingsSchema");

jest.setTimeout(30000);

describe("Feature: Jira Settings - Application properties", () => {
  test("Should get application properties", async () => {
    const res = await JiraSettingsService.getApplicationProperties();

    expect(res.status).toBe(200);
    expect(res.data).toBeDefined();
    expect(Array.isArray(res.data)).toBe(true);

    // Validação do schema
    for (const item of res.data) {
      const validation = applicationPropertiesSchema.validate(item);
      expect(validation.error).toBeUndefined();
    }
  });
});
