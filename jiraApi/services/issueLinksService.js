const RequestManager = require("../../core/requestManager");
const logger = require("../../core/logger");

class IssueLinksService {
  constructor() {
    this.requestManager = RequestManager.getInstance();
  }

  async createIssueLink(customFields = {}) {
    const payload = {
      type: {
        name: customFields.linkType || "Blocks"
      },
      inwardIssue: {
        key: customFields.inwardIssueKey
      },
      outwardIssue: {
        key: customFields.outwardIssueKey
      }
    };
    
    if (customFields.comment) {
      payload.comment = customFields.comment;
    }

    logger.info(`Creating issue link between ${customFields.inwardIssueKey} and ${customFields.outwardIssueKey}`);
    return this.requestManager.post("rest/api/3/issueLink", payload);
  }

  async getIssueLinks(issueKey) {
    logger.info(`Fetching issue links for: ${issueKey}`);
    return this.requestManager.get(`rest/api/3/issue/${issueKey}?fields=issuelinks`);
  }

  async deleteIssueLink(linkId) {
    logger.info(`Deleting issue link: ${linkId}`);
    return this.requestManager.delete(`rest/api/3/issueLink/${linkId}`);
  }
}

module.exports = new IssueLinksService();