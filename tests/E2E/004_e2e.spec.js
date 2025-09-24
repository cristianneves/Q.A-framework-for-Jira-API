const ProjectService = require("../../jiraApi/services/projectService");
const IssueService = require("../../jiraApi/services/issueService");
const issueLinksService = require("../../jiraApi/services/issueLinksService");

jest.setTimeout(30000);

const randomKey = `PRJ${Math.floor(Math.random() * 100000)}`;
const projectName = `Test Project ${randomKey}`;
const issueService = new IssueService(randomKey);
let issueKey1, issueKey2, linkId;

describe("Feature: Issue Links - Full Workflow", () => {
  beforeAll(async () => {
    const projectRes = await ProjectService.createProject(randomKey, projectName);
    expect(projectRes.status).toBe(201);
  });

  //
  
  test("Should create issues and manage issue links", async () => {
    const errors = [];

    const check = (fn, msg) => {
      try { fn(); } 
      catch (e) { errors.push(`${msg}: ${e.message}`); }
    };

    const issue1 = await issueService.createIssue("Issue 1 for linking");
    check(() => expect(issue1.status).toBe(201), "Issue 1 creation");
    issueKey1 = issue1.data?.key;

    const issue2 = await issueService.createIssue("Issue 2 for linking");
    check(() => expect(issue2.status).toBe(201), "Issue 2 creation");
    issueKey2 = issue2.data?.key;

    const linkRes = await issueLinksService.createIssueLink({
      inwardIssueKey: issueKey1,
      outwardIssueKey: issueKey2,
      linkType: "Blocks"
    });
    check(() => expect(linkRes.status).toBe(201), "Link creation");

    const links = await issueLinksService.getIssueLinks(issueKey1);
    check(() => expect(links.status).toBe(200), "Get links");
    check(() => expect(links.data.fields.issuelinks.length).toBeGreaterThan(0), "Links exist");

    const link = links.data.fields.issuelinks.find(l => 
      (l.outwardIssue?.key === issueKey2) || (l.inwardIssue?.key === issueKey2)
    );
    check(() => expect(link).toBeDefined(), "Link found");
    check(() => expect(link.type.name).toBe("Blocks"), "Link type");
    linkId = link?.id;

    if (linkId) {
      const deleteRes = await issueLinksService.deleteIssueLink(linkId);
      check(() => expect(deleteRes.status).toBe(204), "Delete link");

      const verify = await issueLinksService.getIssueLinks(issueKey1);
      const stillExists = verify.data.fields.issuelinks.some(l => l.id === linkId);
      check(() => expect(stillExists).toBe(false), "Link deleted");
    }

    if (errors.length > 0) {
      throw new Error(`${errors.length} failures:\n${errors.join('\n')}`);
    }
  });

  afterAll(async () => {
    const issue1 = await issueService.deleteIssue(issueKey1);
    const issue2 = await issueService.deleteIssue(issueKey2);
    expect(issue1.status).toBe(204);
    expect(issue2.status).toBe(204);
    const res = await ProjectService.deleteProject(randomKey);
    expect(res.status).toBe(204);
  });
});
