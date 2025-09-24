jest.setTimeout(30000);

const ProjectService = require("../../../../jiraApi/services/projectService");
const FilterService = require("../../../../jiraApi/services/filterService");

let projectKey;
let filterId;
let filterName = "Open High Priority";
let filterDescription = "Lists all high priority";
let filterJql;

describe("Negative: Filter Creation with Empty Name Field", () => {
  beforeAll(async () => {
    const randomNum = Math.floor(Math.random() * 100000);
    projectKey = `TST${randomNum}`;
    filterJql = `project = ${projectKey} AND priority = High AND resolution = Unresolved`;
    const projectName = `Test Project ${randomNum}`;
    const resProject = await ProjectService.createProject(projectKey, projectName);
    expect(resProject.status).toBe(201);
  });

  test("Verify that the filter creation fails when the name field is empty", async () => {
    const payload = {
      name: "",
      description: filterDescription,
      jql: filterJql,
    };
    const res = await FilterService.createFilter(payload);
    expect(res.status).toBe(400);
  });

  afterAll(async () => {
    const res = await ProjectService.deleteProject(projectKey);
    expect(res.status).toBe(204);
  });
});
