// worklogService.js
const RequestManager = require("../../core/requestManager");
const logger = require("../../core/logger");

class WorklogService {
  constructor(issueKey) {
    this.requestManager = RequestManager.getInstance();
    this.issueKey = issueKey;
  }

  async postWorklog(data) {
    try {
      const res = await this.requestManager.post(
        `/rest/api/3/issue/${this.issueKey}/worklog`,
        data
      );
      return res;
    } catch (error) {
      logger.error(
        `Failed to post worklog for issue ${this.issueKey}: ${error.message}`
      );
      throw error;
    }
  }

  async putWorklog(worklogId, data) {
    try {
      const res = await this.requestManager.put(
        `/rest/api/3/issue/${this.issueKey}/worklog/${worklogId}`,
        data
      );
      return res;
    } catch (error) {
      logger.error(
        `Failed to update worklog ${worklogId} for issue ${this.issueKey}: ${error.message}`
      );
      throw error;
    }
  }

  async getWorklogs() {
    logger.info(`Fetching worklogs for issue: ${this.issueKey}`);
    return await this.requestManager.get(
      `/rest/api/3/issue/${this.issueKey}/worklog`
    );
  }

  async deleteWorklog(worklogId) {
    try {
      const res = await this.requestManager.delete(
        `/rest/api/3/issue/${this.issueKey}/worklog/${worklogId}`
      );
      return res;
    } catch (error) {
      logger.error(
        `Failed to delete worklog ${worklogId} for issue ${this.issueKey}: ${error.message}`
      );
      throw error;
    }
  }

  async getDeletedWorklogs(params = {}) {
    try {
      const res = await this.requestManager.get('/rest/api/3/worklog/deleted', params);
      return res;
    } catch (error) {
      logger.error(`Failed to fetch deleted worklogs: ${error.message}`);
      throw error;
    }
  }
}

module.exports = WorklogService;
