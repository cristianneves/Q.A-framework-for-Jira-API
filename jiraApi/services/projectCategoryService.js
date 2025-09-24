const RequestManager = require("../../core/requestManager");
const logger = require("../../core/logger");

class ProjectCategoryService {
  constructor() {
    this.requestManager = RequestManager.getInstance();
  }

  async createProjectCategory(data) {
    logger.info("Creating new project category");
    return await this.requestManager.post("/rest/api/3/projectCategory", data);
  }

  async getAllProjectCategories() {
    logger.info("Fetching all project categories");
    return await this.requestManager.get("/rest/api/3/projectCategory");
  }

  async deleteProjectCategory(id) {
    logger.info(`Deleting project category with ID: ${id}`);
    return await this.requestManager.delete(`/rest/api/3/projectCategory/${id}`);
  }
}

module.exports = new ProjectCategoryService();
