const RequestManager = require("../../core/requestManager");
const logger = require("../../core/logger");
const { baseFilter } = require("../entities/baseFilter");

class FilterService {
  constructor() {
    this.requestManager = RequestManager.getInstance();
  }

  async createFilter(customFields = {}) {
    const payload = {
      ...baseFilter,
      ...customFields
    };
    return this.requestManager.post("rest/api/3/filter", payload);
  }

  async getFilter(filterId) {
    logger.info(`Fetching filter: ${filterId}`);
    return this.requestManager.get(`/rest/api/3/filter/${filterId}`);
  }

  async getMyFilters() {
    logger.info("Fetching my filters");
    return this.requestManager.get("/rest/api/3/filter/my");
  }

  async updateFilter(filterId, customFields = {}) {
    const payload = {
      ...baseFilter,
      ...customFields
    };
    logger.info(`Updating filter: ${filterId}`);
    return this.requestManager.put(`/rest/api/3/filter/${filterId}`, payload);
  }

  async favoriteFilter(filterId) {
    logger.info(`Favoriting filter: ${filterId}`);
    return this.requestManager.put(`/rest/api/3/filter/${filterId}/favourite`);
  }

  async getFavoriteFilters() {
    logger.info("Fetching favorite filters");
    return this.requestManager.get(`/rest/api/3/filter/favourite`);
  }

  async searchFilters(params) {
        logger.info("Searching filters with params: ", params);
        return this.requestManager.get(`/rest/api/3/filter/search${params}`);
   }

  async deleteFilter(filterId) {
    logger.info(`Deleting filter: ${filterId}`);
    return this.requestManager.delete(`/rest/api/3/filter/${filterId}`);
  }

  //new end-points 
  async deleteFilterAsFavorite(filterId) {
    logger.info(`Deleting filter: ${filterId}`);
    return this.requestManager.delete(`/rest/api/3/filter/${filterId}/favourite`);
  }

  





}

module.exports = new FilterService();