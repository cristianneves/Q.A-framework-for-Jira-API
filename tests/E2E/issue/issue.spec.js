const ProjectService = require("../../../jiraApi/services/projectService");
const IssueService = require("../../../jiraApi/services/issueService");
const IssueSchema = require("../../../jiraApi/schema/issue/issueSchema");
const changelogSchema = require("../../../jiraApi/schema/changelogSchema");

jest.setTimeout(30000);

const randomKey = `ISSUE${Math.floor(Math.random() * 100000)}`;
const projectName = `Projeto Teste ${randomKey}`;
const issueService = new IssueService(randomKey);

let issueKey;

describe("Feature: Issues - Full Workflow", () => {
  beforeAll(async () => {
    const res = await ProjectService.createProject(randomKey, projectName);
    expect(res.status).toBe(201);
  });

  beforeEach(async () => {
    const res = await issueService.createIssue("Issue for tests");
    issueKey = res.data.key;
    expect(res.status).toBe(201);
  });

  test("Should successfully create a new issue", async () => {
    const res = await issueService.createIssue("Issue of test");
    expect(res.status).toBe(201);
    expect(res.data.key).toBeDefined();
  });

  test("Should fetch an existing issue", async () => {
    const getRes = await issueService.getIssue(issueKey);
    expect(getRes.status).toBe(200);
    expect(getRes.data.key).toBe(issueKey);

    const validation = IssueSchema.validate(getRes.data);
    expect(validation.error).toBeUndefined();
  });

  test("Should update an existing issue", async () => {
    const newSummary = "Updated summary";
    const updateRes = await issueService.updateIssue(issueKey, newSummary);
    expect(updateRes.status).toBe(204);

    const getRes = await issueService.getIssue(issueKey);
    expect(getRes.status).toBe(200);
    expect(getRes.data.fields.summary).toBe(newSummary);
  });

  test("Should send a notification to the specified users", async () => {
    const res = await issueService.sendNotification(issueKey);
    expect(res.status).toBe(204);
  });

  test("Should fetch a changelog of an existing issue", async () => {
    const getRes = await issueService.getChangelogs(issueKey);
    expect(getRes.status).toBe(200);

    const validation = changelogSchema.validate(getRes.data);
    expect(validation.error).toBeUndefined();
  });

  test("Should delete an existing issue", async () => {
    const res = await issueService.deleteIssue(issueKey);
    expect(res.status).toBe(204);
  });

  test("Should fetch issue types for the project", async () => {
    const res = await issueService.getIssueTypesForProject();
    expect(res.status).toBe(200);
  });

  test("Should fetch create issue metadata", async () => {
    const res = await issueService.getCreateIssueMetadata();
    expect(res.status).toBe(200);
    expect(res.data.projects).toBeDefined();
  });

  test("Should fetch available transitions for an issue", async () => {
    const res = await issueService.getIssueTransitions(issueKey);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.data.transitions)).toBe(true);
  });

  test("Should return 404 when fetching a non-existent issue", async () => {
    const res = await issueService.getNonexistentIssue();

    expect(res).toBeInstanceOf(Error);
    expect(res.response.status).toBe(404);
  });



  test("Should return 400 when creating an issue without summary", async () => {
    const res = await issueService.createIssueWithoutSummary();

    expect(res).toBeInstanceOf(Error);
    expect(res.response.status).toBe(400);
  });




  afterAll(async () => {
    const res = await ProjectService.deleteProject(randomKey);
    expect(res.status).toBe(204);
  });


});
