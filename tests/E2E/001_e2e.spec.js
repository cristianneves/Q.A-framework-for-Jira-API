const ProjectService = require("../../jiraApi/services/projectService");
const IssueService = require("../../jiraApi/services/issueService");
const IssueVotesService = require("../../jiraApi/services/issueVotesService");
const IssueCommentsService = require("../../jiraApi/services/issueCommentsService");
const IssueSchema = require("../../jiraApi/schema/issue/issueSchema");
const changelogSchema = require("../../jiraApi/schema/changelogSchema");

jest.setTimeout(30000);

const randomKey = `ISSUE${Math.floor(Math.random() * 100000)}`;
const projectName = `Projeto Teste ${randomKey}`;
const issueService = new IssueService(randomKey);

let issueKey;
let commentId;

describe("Feature: Issues - Full Workflow with Votes", () => {
  beforeAll(async () => {
    const res = await ProjectService.createProject(randomKey, projectName);
    expect(res.status).toBe(201);
  });

  test("Should create, update, comment, add vote, and verify the vote", async () => {
    // 1. Create a new issue
    const createRes = await issueService.createIssue("New test issue e2e");
    expect(createRes.status).toBe(201);
    expect(createRes.data.key).toBeDefined();
    issueKey = createRes.data.key;

    // 2. Update the issue description
    const newSummary = "Updated summary for e2e test";
    const updateRes = await issueService.updateIssue(issueKey, newSummary);
    expect(updateRes.status).toBe(204);

    const getRes = await issueService.getIssue(issueKey);
    expect(getRes.status).toBe(200);
    expect(getRes.data.fields.summary).toBe(newSummary);

    // 3. Add a comment to the issue
    const commentText = "This is a comment on the issue";
    const commentRes = await IssueCommentsService.createIssueComment(issueKey, commentText);
    expect(commentRes.status).toBe(201);
    expect(commentRes.data).toHaveProperty("id");
    commentId = commentRes.data.id;

    const getCommentRes = await IssueCommentsService.getIssueComment(issueKey, commentId);
    expect(getCommentRes.status).toBe(200);
    expect(getCommentRes.data.body.content[0].content[0].text).toBe(commentText);

    // 4. Add a vote to the issue
    const voteRes = await IssueVotesService.addIssueVote(issueKey);
    expect(voteRes.status).toBe(204);

    // 5. Verify that the vote has been added
    const votesRes = await IssueVotesService.getIssueVotes(issueKey);
    expect(votesRes.status).toBe(200);
    expect(Array.isArray(votesRes.data.voters)).toBe(true);
    expect(votesRes.data.voters.length).toBeGreaterThan(0);

    // 6. Verify the updates and comments
    const finalGetRes = await issueService.getIssue(issueKey);
    expect(finalGetRes.status).toBe(200);
    expect(finalGetRes.data.key).toBe(issueKey);
    expect(finalGetRes.data.fields.summary).toBe("Updated summary for e2e test");

    const finalCommentRes = await IssueCommentsService.listIssueComments(issueKey);
    expect(finalCommentRes.status).toBe(200);
    expect(finalCommentRes.data.comments.length).toBeGreaterThan(0);
  });

  afterAll(async () => {
    const res = await ProjectService.deleteProject(randomKey);
    expect(res.status).toBe(204);
  });
});
