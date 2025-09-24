jest.setTimeout(30000);

const ProjectService = require("../../../jiraApi/services/projectService");
const FilterService = require("../../../jiraApi/services/filterService");
const { filterSchema } = require("../../../jiraApi/schema/filter/filterSchema");


let projectKey;
let filterId;
let filterName = "Open High Priority";
let filterDescription = "Lists all high priority";
let filterJql;

let updateFilterName = "All Open Issues";
let updateFilterDescription = "Lists all open issues";
let updateFilterJql = "resolution is empty";

describe("Feature: Filters - Full Workflow", () => {
  beforeAll(async () => {
    const randomNum = Math.floor(Math.random() * 100000);
    projectKey = `TST${randomNum}`;
    filterJql = `project = ${projectKey} AND priority = High AND resolution = Unresolved`;
    const projectName = `Test Project ${randomNum}`;
    const resProject = await ProjectService.createProject(projectKey, projectName);
    expect(resProject.status).toBe(201);
  });

  test("Create a custom filter", async () => {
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


    

  test("Retrieve filter details by ID", async () => {
    const res = await FilterService.getFilter(filterId);
    expect(res.status).toBe(200);
    expect(res.data).toHaveProperty("id", filterId);
    expect(res.data).toHaveProperty("name", filterName);
    expect(res.data).toHaveProperty("jql", filterJql);
    const { error } = filterSchema.validate(res.data);
    expect(error).toBeUndefined();
  });

  test("Retrieve my filters", async () => {
    const res = await FilterService.getMyFilters();
    expect(res.status).toBe(200);
    expect(Array.isArray(res.data)).toBe(true);
    expect(res.data.length).toBeGreaterThan(0);
    res.data.forEach((filter) => {
      const { error } = filterSchema.validate(filter);
      expect(error).toBeUndefined();
    });
  });

  test("Search filters by name", async () => {
    let searchFilter = `?filterName=${filterName}`;
    const res = await FilterService.searchFilters(searchFilter);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.data.values)).toBe(true);
  });

  test("Edit filter", async () => {
    const payload = {
      name: updateFilterName,
      description: updateFilterDescription,
      jql: updateFilterJql,
    };

    const res = await FilterService.updateFilter(filterId, payload);
    expect(res.status).toBe(200);
    expect(res.data).toHaveProperty("id", filterId);
    expect(res.data).toHaveProperty("name", updateFilterName);
    expect(res.data).toHaveProperty("jql", updateFilterJql);
    const { error } = filterSchema.validate(res.data);
    expect(error).toBeUndefined();
  });

  test("Add filter as favorite", async () => {
    const res = await FilterService.favoriteFilter(filterId);
    expect(res.status).toBe(200);
  });


  test("Verify that the list of favorite filters is returned", async () => {
    const res = await FilterService.getFavoriteFilters();
    expect(res.status).toBe(200);
    expect(Array.isArray(res.data)).toBe(true);
    res.data.forEach((filter) => {
      const { error } = filterSchema.validate(filter);
      expect(error).toBeUndefined();
    });
  });


   test("Remove filter as favorite", async () => {
    const res = await FilterService.deleteFilterAsFavorite(filterId);
    expect(res.status).toBe(200);
  });


  test("Delete filter by ID", async () => {
    const res = await FilterService.deleteFilter(filterId);
    expect(res.status).toBe(204);
  });

  afterAll(async () => {
    const res = await ProjectService.deleteProject(projectKey);
    expect(res.status).toBe(204);
  });
});
