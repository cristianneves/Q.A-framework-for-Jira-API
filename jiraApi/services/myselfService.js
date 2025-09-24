const RequestManager = require("../../core/requestManager");
const logger = require("../../core/logger");

class MyselfService {
  constructor() {
    this.requestManager = RequestManager.getInstance();
  }

  async getLocale() {
    logger.info("Fetching user locale preference");
    return await this.requestManager.get("/rest/api/3/mypreferences/locale");
  }

  async getCurrentUser() {
    logger.info("Fetching current user info");
    return await this.requestManager.get("/rest/api/3/myself");
  }

}

module.exports = new MyselfService();
