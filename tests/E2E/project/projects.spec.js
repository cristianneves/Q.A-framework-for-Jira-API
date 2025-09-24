const ProjectService = require("../../../jiraApi/services/projectService");
const { projectSchema } = require("../../../jiraApi/schema/project/projectSchema");

jest.setTimeout(30000);

const randomKey = `PRJ${Math.floor(Math.random() * 100000)}`;
const projectName = `Test Project ${randomKey}`;

describe("Feature: Projects - Full Flow", () => {
  beforeAll(async () => {
    const res = await ProjectService.createProject(randomKey, projectName);
    expect(res.status).toBe(201);
  });

  test("Should retrieve a specific project successfully", async () => {
    const res = await ProjectService.requestManager.get(`/rest/api/3/project/${randomKey}`);
    expect(res.status).toBe(200);
    expect(res.data.key).toBe(randomKey);

    const validation = projectSchema.validate(res.data);
    expect(validation.error).toBeUndefined();
  });

  test("Should update the project description", async () => {
    const updatedDescription = "Updated via automated test";
    const updatePayload = { description: updatedDescription };

    const updateRes = await ProjectService.requestManager.put(
      `/rest/api/3/project/${randomKey}`,
      updatePayload
    );
    expect(updateRes.status).toBe(200);

    const getRes = await ProjectService.requestManager.get(`/rest/api/3/project/${randomKey}`);
    expect(getRes.status).toBe(200);
    expect(getRes.data.description).toBe(updatedDescription);
  });

  test("Should retrieve a paginated list of projects", async () => {
    const res = await ProjectService.getProjectsPaginated();
    expect(res.status).toBe(200);
    expect(Array.isArray(res.data.values)).toBe(true);
    expect(res.data.values.length).toBeGreaterThan(0);
  });

  test("Should delete a project successfully", async () => {
    const res = await ProjectService.deleteProject(randomKey);
    expect(res.status).toBe(204);
  });

  test("Should restore a deleted project successfully", async () => {
    const res = await ProjectService.restoreProject(randomKey);
    expect(res.status).toBe(200);
  });

  test("Should get all statuses for the project", async () => {
    const res = await ProjectService.getProjectStatuses(randomKey);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.data)).toBe(true);
  });

  test("Should get list of recent projects", async () => {
    const res = await ProjectService.getRecentProjects();
    expect(res.status).toBe(200);
    expect(Array.isArray(res.data)).toBe(true);
  });

  afterAll(async () => {
    const res = await ProjectService.deleteProject(randomKey);
    expect(res.status).toBe(204);
  });
});
