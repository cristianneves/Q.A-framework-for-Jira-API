const ProjectTypeService = require("../../../jiraApi/services/projectTypeService");
const {
  projectTypeArraySchema,
} = require("../../../jiraApi/schema/projectType/projectTypeSchema");

jest.setTimeout(30000);

describe("Feature: Project Types - Retrieve available project types", () => {
  test("Should retrieve all available project types", async () => {
    const res = await ProjectTypeService.getAllProjectTypes();

    expect(res.status).toBe(200);
    expect(Array.isArray(res.data)).toBe(true);

    const validation = projectTypeArraySchema.validate(res.data);
    expect(validation.error).toBeUndefined();
  });
});
