const logger = require("../../../core/logger");
const WorklogService = require("../../../jiraApi/services/worklogService");
const IssueService = require("../../../jiraApi/services/issueService");
const ProjectService = require("../../../jiraApi/services/projectService");

jest.setTimeout(30000);

const randomKey = `ISSUE${Math.floor(Math.random() * 100000)}`;
const projectName = `Test Project ${randomKey}`;

let projectKey;
let issueKey;

const issueService = new IssueService(randomKey);

describe("Feature: Delete worklog for an issue", () => {
  let worklogService;
  let worklogId;

  beforeAll(async () => {
    const res = await ProjectService.createProject(randomKey, projectName);
    expect(res.status).toBe(201);
    projectKey = res.data.key;

    const iss = await issueService.createIssue("Issue for delete test");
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

  test("Delete existing worklog", async () => {
    const res = await worklogService.deleteWorklog(worklogId);
    expect(res.status).toBe(204);
  });

  afterAll(async () => {
    const res = await ProjectService.deleteProject(projectKey);
    expect(res.status).toBe(204);
  });
});
