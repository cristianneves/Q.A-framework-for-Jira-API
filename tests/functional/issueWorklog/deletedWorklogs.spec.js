const WorklogDeletedService = require("../../../jiraApi/services/worklogService");
const deletedWorklogSchema = require("../../../jiraApi/schema/worklog/worklogDeletedSchema");
jest.setTimeout(30000);

describe("Feature: Get deleted worklogs", () => {
  let worklogDeletedService;

  beforeAll(() => {
    worklogDeletedService = new WorklogDeletedService();
  });

  test("Fetch deleted worklogs", async () => {
    const params = {
      since: Date.now() - 7 * 24 * 60 * 60 * 1000,
      maxResults: 50
    };

    const res = await worklogDeletedService.getDeletedWorklogs(params);
    expect(res.status).toBe(200);

    const { error } = deletedWorklogSchema.validate(res.data);
    expect(error).toBeUndefined();

    expect(Array.isArray(res.data.values)).toBe(true);
  });
});
