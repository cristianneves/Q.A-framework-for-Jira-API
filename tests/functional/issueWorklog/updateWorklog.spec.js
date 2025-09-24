const logger = require("../../../core/logger");
const WorklogService = require("../../../jiraApi/services/worklogService");
const IssueService = require("../../../jiraApi/services/issueService");
const ProjectService = require("../../../jiraApi/services/projectService");
const worklogPostSchema = require("../../../jiraApi/schema/worklog/worklogPostSchema.js");

jest.setTimeout(30000);

const randomKey = `ISSUE${Math.floor(Math.random() * 100000)}`;
const projectName = `Test Project ${randomKey}`;

let projectKey;
let issueKey;

const issueService = new IssueService(randomKey);

describe("Feature: Update worklog for an issue", () => {
  let worklogService;
  let worklogId;

  beforeAll(async () => {
    const res = await ProjectService.createProject(randomKey, projectName);
    expect(res.status).toBe(201);
    projectKey = res.data.key;

    const iss = await issueService.createIssue("Issue for update test");
    issueKey = iss.data.key;
    expect(iss.status).toBe(201);

    worklogService = new WorklogService(issueKey);

    const createRes = await worklogService.postWorklog({
      timeSpent: "1h",
      started: "2025-05-29T10:00:00.000+0000",
      author: { accountId: "712020:11499c07-19a9-4fb8-bcf2-2dd4855b4da1" }
    });
    expect(createRes.status).toBe(201);
    worklogId = createRes.data.id;
  });

  test("Update existing worklog", async () => {
    const updatedData = {
      timeSpent: "3h",
      started: "2025-05-29T08:00:00.000+0000",
      author: { accountId: "712020:11499c07-19a9-4fb8-bcf2-2dd4855b4da1" }
    };

    const res = await worklogService.putWorklog(worklogId, updatedData);
    expect(res.status).toBe(200);

    const { error } = worklogPostSchema.validate(res.data);
    expect(error).toBeUndefined();

    expect(res.data.timeSpent).toBe("3h");
  });

  afterAll(async () => {
    const res = await ProjectService.deleteProject(projectKey);
    expect(res.status).toBe(204);
  });
});
