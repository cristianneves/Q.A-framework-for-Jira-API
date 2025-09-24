const path = require('path');
const IssueService = require("../../jiraApi/services/issueService");
const WorklogService = require("../../jiraApi/services/worklogService");
const IssueCommentsService = require("../../jiraApi/services/issueCommentsService");
const ProjectService = require("../../jiraApi/services/projectService");

const { loadOrGenerateSchema } = require('../../jiraApi/utils/loadOrGenerateSchema');
const IssueService = require("../../jiraApi/services/issueService.js");
const WorklogService = require("../../jiraApi/services/worklogService.js");
const IssueCommentsService = require("../../jiraApi/services/issueCommentsService.js");
const ProjectService = require("../../jiraApi/services/projectService.js");
const worklogPostSchema = require("../../jiraApi/schema/worklog/worklogPostSchema.js");
const {commentSchema} = require("../../jiraApi/schema/issueComment/commentSchema.js");

jest.setTimeout(30000);

const randomKey = `ISSUE${Math.floor(Math.random() * 100000)}`;
const issueService = new IssueService(randomKey);
const projectName = `Test Project ${randomKey}`;
let issueKey;
let commentId;
let worklogId;
describe("E2E - Issue with worklogs and comments", () => {
    beforeAll(async () => {
        const projectRes = await ProjectService.createProject(randomKey, projectName);
        expect(projectRes.status).toBe(201);
    });

    test("Full flow: create issue, add worklog, add comment, validate and cleanup", async () => {
        const createIssueRes = await issueService.createIssue("Issue for worklog and comment test");
        expect(createIssueRes.status).toBe(201);
        issueKey = createIssueRes.data.key;

        const worklogService = new WorklogService(issueKey);

        const worklogData = {
            timeSpent: "2h",
            started: "2025-05-29T10:00:00.000+0000",
            author: {
                accountId: "712020:11499c07-19a9-4fb8-bcf2-2dd4855b4da1",
            },
        };

        const resWorklog = await worklogService.postWorklog(worklogData);
        expect(resWorklog.status).toBe(201);
        worklogId = resWorklog.data.id;

        const { errorWorklog } = worklogPostSchema.validate(resWorklog.data);
        expect(errorWorklog).toBeUndefined();

        const resComment = await IssueCommentsService.createIssueComment(
            issueKey,
            "Comment created via automated testing"
        );
        expect(resComment.status).toBe(201);
        expect(resComment.data).toHaveProperty("id");
        commentId = resComment.data.id;

        const { errorComment } = commentSchema.validate(resComment.data);
        expect(errorComment).toBeUndefined();

        const resGetComment = await IssueCommentsService.getIssueComment(issueKey, commentId);
        expect(resGetComment.status).toBe(200);
        expect(resGetComment.data).toHaveProperty("id", commentId);

        const { errorGetComment } = commentSchema.validate(resGetComment.data);
        expect(errorGetComment).toBeUndefined();

        const worklogsRes = await worklogService.getWorklogs(issueKey);
        expect(worklogsRes.status).toBe(200);
        const foundWorklog = worklogsRes.data.worklogs.find(w => w.id === worklogId);
        expect(foundWorklog).toBeDefined();

        const deleteCommentRes = await IssueCommentsService.deleteIssueComment(issueKey, commentId);
        expect(deleteCommentRes.status).toBe(204);

        const deleteIssueRes = await issueService.deleteIssue(issueKey);
        expect(deleteIssueRes.status).toBe(204);
    });

    afterAll(async () => {
        const res = await ProjectService.deleteProject(randomKey);
        expect(res.status).toBe(204);
    });
});
