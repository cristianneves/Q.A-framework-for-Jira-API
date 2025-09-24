const RequestManager = require("../../core/requestManager");
const logger = require("../../core/logger");

class IssueVotesService {
  constructor() {
    this.requestManager = RequestManager.getInstance();
  }

  async getIssueVotes(issueKey) {
    logger.info(`Listing votes of issue: ${issueKey}`);
    return this.requestManager.get(`/rest/api/3/issue/${issueKey}/votes`);
  }

  async addIssueVote(issueKey) {
    logger.info(`Adding vote to issue: ${issueKey}`);
    return this.requestManager.post(`/rest/api/3/issue/${issueKey}/votes`);
  }

  async removeIssueVote(issueKey) {
    logger.info(`Removing vote from issue: ${issueKey}`);
    return this.requestManager.delete(`/rest/api/3/issue/${issueKey}/votes`);
  }
}

module.exports = new IssueVotesService();
