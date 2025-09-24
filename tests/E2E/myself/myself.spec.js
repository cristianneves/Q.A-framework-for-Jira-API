const MyselfService = require("../../../jiraApi/services/myselfService");
const { myselfSchema } = require("../../../jiraApi/schema/myself/myselfSchema");




jest.setTimeout(30000);

describe("Feature: Myself - Jira user context operations", () => {
  test("Should get user locale", async () => {
    const res = await MyselfService.getLocale();
    expect(res.status).toBe(200);
    expect(res.data.locale).toMatch(/^[a-z]{2}([-_][A-Z]{2})?$/);
  });

  test("Should get current user details", async () => {
    const res = await MyselfService.getCurrentUser();
    expect(res.status).toBe(200);
    expect(res.data).toHaveProperty("accountId");
    expect(res.data).toHaveProperty("emailAddress");
    expect(res.data).toHaveProperty("displayName");
  });
});
