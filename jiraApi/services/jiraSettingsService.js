const RequestManager = require("../../core/requestManager");
const logger = require("../../core/logger");

class JiraSettingsService {
  constructor() {
    this.requestManager = RequestManager.getInstance();
  }

  async getApplicationProperties() {
    logger.info("Fetching Jira application properties");
    return await this.requestManager.get("/rest/api/3/application-properties");
  }
}

module.exports = new JiraSettingsService();
