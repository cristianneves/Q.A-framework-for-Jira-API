const ProjectService = require("../../jiraApi/services/projectService");
const IssueService = require("../../jiraApi/services/issueService");
const filterService = require("../../jiraApi/services/filterService");
const { loadOrGenerateSchema } = require("../../jiraApi/utils/loadOrGenerateSchema");
const path = require("path");

jest.setTimeout(30000);

const randomKey = `ISSUE${Math.floor(Math.random() * 100000)}`;
const projectName = `Test Project ${randomKey}`;
const issueService = new IssueService(randomKey);
let issueKey;
let filterId;

describe("E2E - User using filters with issues", () => {
    beforeAll(async () => {
        const projectRes = await ProjectService.createProject(randomKey, projectName);
        expect(projectRes.status).toBe(201);
    });

    test("Complete flow of filter with issue", async () => {
        const createIssueRes = await issueService.createIssue("Issue for filter");
        expect(createIssueRes.status).toBe(201);
        issueKey = createIssueRes.data.key;

        const jql = `project = ${randomKey} AND summary ~ "filter"`;
        const createFilterRes = await filterService.createFilter({
            name: `Test Filter ${randomKey}`,
            jql,
            favourite: false
        });
        expect(createFilterRes.status).toBe(200);

        const schemaPath = path.join(__dirname, "../../jiraApi/schema/generated/filterSchema.json");
        const validate = loadOrGenerateSchema(createFilterRes.data, schemaPath, "filter");
        const valid = validate(createFilterRes.data);
        expect(valid).toBe(true);
        if (!valid) console.error(validate.errors);

        filterId = createFilterRes.data.id;

        const favRes = await filterService.favoriteFilter(filterId);
        expect(favRes.status).toBe(200);

        const favList = await filterService.getFavoriteFilters();
        expect(favList.status).toBe(200);
        const found = favList.data.find(f => f.id === filterId);
        expect(found).toBeDefined();

        const updateRes = await filterService.updateFilter(filterId, {
            name: `Updated Filter ${randomKey}`,
            jql,
            favourite: true
        });
        expect(updateRes.status).toBe(200);

        const deleteRes = await filterService.deleteFilter(filterId);
        expect(deleteRes.status).toBe(204);
    });

    afterAll(async () => {
        const res = await ProjectService.deleteProject(randomKey);
        expect(res.status).toBe(204);
    });
});
