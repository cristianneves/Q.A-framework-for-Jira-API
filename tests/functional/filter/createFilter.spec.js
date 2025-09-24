jest.setTimeout(30000);

const ProjectService = require("../../../jiraApi/services/projectService");
const FilterService = require("../../../jiraApi/services/filterService");
const { filterSchema } = require("../../../jiraApi/schema/filter/filterSchema");


let projectKey;
let filterId;
let filterName = "Open High Priority";
let filterDescription = "Lists all high priority";
let filterJql;
let filterStatus;

describe("Feature : Filter Creation with spaces in name field", () => {
  beforeAll(async () => {
    const randomNum = Math.floor(Math.random() * 100000);
    projectKey = `TST${randomNum}`;
    filterJql = `project = ${projectKey} AND priority = High AND resolution = Unresolved`;
    const projectName = `Test Project ${randomNum}`;
    const resProject = await ProjectService.createProject(projectKey, projectName);
    expect(resProject.status).toBe(201);
  });

  test("Verify that filter creation accepts spaces in the name field", async () => {
    const payload = {
      name: filterName,
      description: filterDescription,
      jql: filterJql,
    };
    const res = await FilterService.createFilter(payload);

    expect(res.status).toBe(200);
    expect(res.data).toHaveProperty("id");
    expect(res.data).toHaveProperty("name", filterName);
    expect(res.data).toHaveProperty("jql", filterJql);
    filterId = res.data.id;
    const { error } = filterSchema.validate(res.data);
    expect(error).toBeUndefined();
  });

  afterAll(async () => {
    if (filterId) {
       const resFilter = await FilterService.deleteFilter(filterId);
       expect(resFilter.status).toBe(204);
    }
    const res = await ProjectService.deleteProject(projectKey);
    expect(res.status).toBe(204);
  });
});
