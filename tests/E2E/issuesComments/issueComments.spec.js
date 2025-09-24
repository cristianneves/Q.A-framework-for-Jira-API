jest.setTimeout(30000);
const ProjectService = require("../../../jiraApi/services/projectService");
const IssueCommentsService = require("../../../jiraApi/services/issueCommentsService");
const { commentSchema } = require("../../../jiraApi/schema/issueComment/commentSchema");
const IssueService = require("../../../jiraApi/services/issueService");

const randomKey = `ISSUE${Math.floor(Math.random() * 100000)}`;
const projectName = `Test Project ${randomKey}`;

let projectKey;
let issueKey;
let commentId;

const issueService = new IssueService(randomKey);

describe("Feature: Issue Comments - full workflow", () => {
  beforeAll(async () => {
    const res = await ProjectService.createProject(randomKey, projectName);
    expect(res.status).toBe(201);
    projectKey = res.data.key;

    const iss = await issueService.createIssue("Issue for test");
    issueKey = iss.data.key;
    expect(iss.status).toBe(201);
  });

  test("Create comment on issue", async () => {
    const res = await IssueCommentsService.createIssueComment(
      issueKey,
      "Comment created via automated testing"
    );
    expect(res.status).toBe(201);
    expect(res.data).toHaveProperty("id");
    commentId = res.data.id;

    const { error } = commentSchema.validate(res.data);
    expect(error).toBeUndefined();
  });

  test("List issue comments", async () => {
    const res = await IssueCommentsService.listIssueComments(issueKey);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.data.comments)).toBe(true);
    expect(res.data.comments.length).toBeGreaterThan(0);

    res.data.comments.forEach((comment) => {
      const { error } = commentSchema.validate(comment);
      expect(error).toBeUndefined();
    });
  });

  test("Get specific issue comment", async () => {
    const res = await IssueCommentsService.getIssueComment(issueKey, commentId);
    expect(res.status).toBe(200);
    expect(res.data).toHaveProperty("id", commentId);

    const { error } = commentSchema.validate(res.data);
    expect(error).toBeUndefined();
  });

  test("Update issue comment", async () => {
    const updatedText = "Comment updated via automated testing";
    const res = await IssueCommentsService.updateIssueComment(
      issueKey,
      commentId,
      updatedText
    );
    expect(res.status).toBe(200);
    expect(res.data.body.content[0].content[0].text).toMatch("Comment updated via automated testing");

    const { error } = commentSchema.validate(res.data);
    expect(error).toBeUndefined();
  });

  test("Delete issue comment", async () => {
    const res = await IssueCommentsService.deleteIssueComment(
      issueKey,
      commentId
    );
    expect(res.status).toBe(204);
  });

  afterAll(async () => {
    const res = await ProjectService.deleteProject(projectKey);
    expect(res.status).toBe(204);
  });
});
