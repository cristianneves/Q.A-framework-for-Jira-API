const logger = require("../../../core/logger");
const WorklogService = require("../../../jiraApi/services/worklogService");
const IssueService = require("../../../jiraApi/services/issueService");
const ProjectService = require("../../../jiraApi/services/projectService");
const { baseProject } = require("../../../jiraApi/entities/baseProject");
const worklogGetSchema = require("../../../jiraApi/schema/worklog/worklogGetSchema");

jest.setTimeout(30000);

const randomKey = `ISSUE${Math.floor(Math.random() * 100000)}`;
const projectName = `Test Project ${randomKey}`;

let projectKey;
let issueKey;

const issueService = new IssueService(randomKey);

describe("Feature: Worklog for an issue", () => {
  beforeAll(async () => {
    const res = await ProjectService.createProject(randomKey, projectName);
    expect(res.status).toBe(201);
    projectKey = res.data.key;

    const iss = await issueService.createIssue("Issue for test");
    issueKey = iss.data.key;
    expect(iss.status).toBe(201);
  });

  test("Fetch worklogs of the issue", async () => {
    const worklogService = new WorklogService(issueKey);
    const res = await worklogService.getWorklogs();
    expect(res.status).toBe(200);
    expect(Array.isArray(res.data.worklogs)).toBe(true);

    const { error } = worklogGetSchema.validate(res.data);
    expect(error).toBeUndefined();
  });

  afterAll(async () => {
    const res = await ProjectService.deleteProject(projectKey);
    expect(res.status).toBe(204);
  });
});
