const RequestManager = require("../../core/requestManager");
const logger = require("../../core/logger");

class ProjectTypeService {
  constructor() {
    this.requestManager = RequestManager.getInstance();
  }

  async getAllProjectTypes() {
    logger.info("Fetching all project types");
    return await this.requestManager.get("/rest/api/3/project/type");
  }
}

module.exports = new ProjectTypeService();
