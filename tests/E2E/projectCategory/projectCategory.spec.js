const ProjectCategoryService = require("../../../jiraApi/services/projectCategoryService");
const {
  projectCategorySchema,
  projectCategoryArraySchema,
} = require("../../../jiraApi/schema/projectCategory/projectCategorySchema");

jest.setTimeout(30000);

describe("Feature: Project Categories - CRUD Operations", () => {
  let createdCategoryId;

  test("Should create a new project category", async () => {
    const data = {
      name: `AutomationCategory-${Date.now()}`,
      description: "Category created by automated test",
    };

    const res = await ProjectCategoryService.createProjectCategory(data);

    expect(res.status).toBe(201);
    expect(res.data).toHaveProperty("id");
    const validation = projectCategorySchema.validate(res.data);
    expect(validation.error).toBeUndefined();

    createdCategoryId = res.data.id;
  });

  test("Should retrieve all project categories", async () => {
    const res = await ProjectCategoryService.getAllProjectCategories();

    expect(res.status).toBe(200);
    const validation = projectCategoryArraySchema.validate(res.data);
    expect(validation.error).toBeUndefined();
  });

  test("Should delete the created project category", async () => {
    const res = await ProjectCategoryService.deleteProjectCategory(createdCategoryId);

    expect(res.status).toBe(204);
  });
});
