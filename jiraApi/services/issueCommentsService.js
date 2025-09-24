const RequestManager = require("../../core/requestManager");
const logger = require("../../core/logger");
const { baseComment } = require("../entities/baseComment"); 

class IssueCommentsService {
  constructor() {
    this.requestManager = RequestManager.getInstance();
  }

  async listIssueComments(issueKey) {
    logger.info(`Listing comments of issue: ${issueKey}`);
    return this.requestManager.get(`/rest/api/3/issue/${issueKey}/comment`);
  }

  async createIssueComment(issueKey, customText = "Comment created via automated test") {
    const payload = {
      ...baseComment,
      body: {
        ...baseComment.body,
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: customText,
              },
            ],
          },
        ],
      },
    };

    logger.info(`Creating comment on issue: ${issueKey}`);
    return this.requestManager.post(`/rest/api/3/issue/${issueKey}/comment`, payload);
  }

  async getIssueComment(issueKey, commentId) {
    logger.info(`Fetching comment ${commentId} of issue: ${issueKey}`);
    return this.requestManager.get(`/rest/api/3/issue/${issueKey}/comment/${commentId}`);
  }

  async updateIssueComment(issueKey, commentId, customText = "Comment updated via automated test") {
    const payload = {
      ...baseComment,
      body: {
        ...baseComment.body,
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: customText,
              },
            ],
          },
        ],
      },
    };

    logger.info(`Updating comment ${commentId} of issue: ${issueKey}`);
    return this.requestManager.put(`/rest/api/3/issue/${issueKey}/comment/${commentId}`, payload);
  }

  async deleteIssueComment(issueKey, commentId) {
    logger.info(`Deleting comment ${commentId} of issue: ${issueKey}`);
    return this.requestManager.delete(`/rest/api/3/issue/${issueKey}/comment/${commentId}`);
  }
}

module.exports = new IssueCommentsService();
