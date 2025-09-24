jest.setTimeout(30000);
const ProjectService = require("../../../jiraApi/services/projectService");
const IssueVotesService = require("../../../jiraApi/services/issueVotesService");
const { voterSchema } = require("../../../jiraApi/schema/issueVote/voteSchema");
const IssueService = require("../../../jiraApi/services/issueService");

const randomKey = `ISSUE${Math.floor(Math.random() * 100000)}`;
const projectName = `Projeto Teste ${randomKey}`;

let projectKey;
let issueKey;

const issueService = new IssueService(randomKey);

describe("Feature: Issue Votes - full workflow", () => {
  
  beforeAll(async () => {
    const res = await ProjectService.createProject(randomKey, projectName);
    expect(res.status).toBe(201);
    projectKey = res.data.key;

    const iss = await issueService.createIssue("Issue test");
    issueKey = iss.data.key;
    expect(iss.status).toBe(201);
  });

  test("Add vote to issue", async () => {
    const res = await IssueVotesService.addIssueVote(issueKey);
    expect(res.status).toBe(204);
  });

  test("List votes on issue", async () => {
    const res = await IssueVotesService.getIssueVotes(issueKey);
    expect(res.status).toBe(200);
    
    expect(Array.isArray(res.data.voters)).toBe(true);
    expect(res.data.voters.length).toBeGreaterThan(0);

    res.data.voters.forEach((vote) => {
        const { error } = voterSchema.validate(vote);
        expect(error).toBeUndefined();
    });
  });

  test("Remove vote from issue", async () => {
    const res = await IssueVotesService.removeIssueVote(issueKey);
    expect(res.status).toBe(204);
  });

  afterAll(async () => {
    const res = await ProjectService.deleteProject(projectKey);
    expect(res.status).toBe(204);
  });
});
