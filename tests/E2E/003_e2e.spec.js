const ProjectCategoryService = require("../../jiraApi/services/projectCategoryService");
const ProjectTypeService = require("../../jiraApi/services/projectTypeService");
const ProjectService = require("../../jiraApi/services/projectService");

jest.setTimeout(30000);

const randomKey = `CAT${Math.floor(Math.random() * 100000)}`;
const categoryName = `Test Category ${randomKey}`;
const categoryDescription = "Automated test category";
const projectName = `Project from category ${randomKey}`;
let categoryId;
let selectedProjectTypeKey;

describe("E2E - Category + Types + Project full creation flow", () => {
  test("Create category, list categories, get types and create project", async () => {
    const createCategoryRes = await ProjectCategoryService.createProjectCategory({
      name: categoryName,
      description: categoryDescription,
    });
    expect(createCategoryRes.status).toBe(201);
    categoryId = createCategoryRes.data.id;

    const allCategoriesRes = await ProjectCategoryService.getAllProjectCategories();
    expect(allCategoriesRes.status).toBe(200);
    expect(Array.isArray(allCategoriesRes.data)).toBe(true);

    const foundCategory = allCategoriesRes.data.find(cat => cat.id === categoryId);
    expect(foundCategory).toBeDefined();

    const projectTypesRes = await ProjectTypeService.getAllProjectTypes();
    expect(projectTypesRes.status).toBe(200);
    expect(Array.isArray(projectTypesRes.data)).toBe(true);
    expect(projectTypesRes.data.length).toBeGreaterThan(0);

    selectedProjectTypeKey = projectTypesRes.data[0].key;
    expect(selectedProjectTypeKey).toBeDefined();

    const projectKey = `PRJ${Math.floor(Math.random() * 100000)}`;
    const createProjectRes = await ProjectService.createProject(
      projectKey,
      projectName,
      selectedProjectTypeKey,
      categoryId
    );
    expect(createProjectRes.status).toBe(201);

    const deleteProjectRes = await ProjectService.deleteProject(projectKey);
    expect(deleteProjectRes.status).toBe(204);

    const deleteCategoryRes = await ProjectCategoryService.deleteProjectCategory(categoryId);
    expect(deleteCategoryRes.status).toBe(204);
  });
});
