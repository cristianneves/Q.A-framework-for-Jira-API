const RequestManager = require('../../core/requestManager');
const logger = require("../../core/logger");

class IssueService {
    constructor(projectKey) {
        this.requestManager = RequestManager.getInstance();
        this.projectKey = projectKey;
    }

    async createIssue(summary) {
        const payload = {
            fields: {
                project: { key: this.projectKey },
                summary,
                issuetype: { name: "Task" }
            }
        };
        logger.info(`Creating issue in project: ${this.projectKey}`);
        return await  this.requestManager.post("/rest/api/3/issue", payload);
    }

    async updateIssue(issueKey, summary) {
        const payload = { fields: { summary } };
        logger.info(`Updating issue: ${issueKey}`);
        return this.requestManager.put(`/rest/api/3/issue/${issueKey}`, payload);
    }

    async getIssue(issueKey) {
        logger.info(`Fetching issue: ${issueKey}`);
        return await this.requestManager.get(`/rest/api/3/issue/${issueKey}`);
    }

    async deleteIssue(issueKey) {
        logger.info(`Deleting issue: ${issueKey}`);
        return await this.requestManager.delete(`/rest/api/3/issue/${issueKey}`);
    }

    async sendNotification(issueKey) {
        const notify = {
                subject: "Notification test\n" +
                    "\n",
                textBody: "still a test to notify via an issue",
                to: {
                    users: [
                        {
                            accountId: "712020:b2137c56-76fe-4b0a-b07a-f8d03b3c4db5"
                        }
                    ]
                }
            };
        logger.info(`Sending notification for issue: ${issueKey}`);
        return await this.requestManager.post(`/rest/api/3/issue/${issueKey}/notify`, notify);
    }

    async getChangelogs(issueKey) {
        logger.info(`Fetching changelogs: ${issueKey}`);
        return await this.requestManager.get(`/rest/api/3/issue/${issueKey}/changelog`);
    }

    async getIssueTypesForProject() {
        logger.info(`Fetching issue types for project: ${this.projectKey}`);
        return await this.requestManager.get(`/rest/api/3/issue/createmeta/${this.projectKey}/issuetypes`);
    }

    async getCreateIssueMetadata() {
        logger.info(`Fetching create issue metadata`);
        return await this.requestManager.get(`/rest/api/3/issue/createmeta`);
    }

    async getIssueTransitions(issueKey) {
        logger.info(`Fetching transitions for issue: ${issueKey}`);
        return await this.requestManager.get(`/rest/api/3/issue/${issueKey}/transitions`);
    }

    async getNonexistentIssue() {
        const invalidKey = "INVALID-9999";
        logger.info(`Trying to fetch non-existent issue: ${invalidKey}`);
        return await this.requestManager.get(`/rest/api/3/issue/${invalidKey}`);
    }

    async createIssueWithoutSummary() {
        const payload = {
            fields: {
                project: { key: this.projectKey },
                issuetype: { name: "Task" }
                // summary ausente
            }
        };
        logger.info(`Attempting to create issue without summary`);
        return await this.requestManager.post("/rest/api/3/issue", payload);
    }
}

module.exports = IssueService;
