const { baseProject } = require('../entities/baseProject');
const RequestManager = require('../../core/requestManager');
const logger = require("../../core/logger");

class ProjectService {
    constructor() {
        this.requestManager = RequestManager.getInstance();
    }

    async createProject(key, name) {
        const payload = {
            key,
            name,
            ...baseProject
        };
        logger.info('Creating a project: ${baseProject.key}');
        return await this.requestManager.post("/rest/api/3/project", payload);
    }

    async getProject(key) {
        logger.info(`Searching for a project: ${key}`);
        return await this.requestManager.get(`/rest/api/3/project/${key}`);
    }

    async updateProject(key, updatePayload) {
        logger.info(`Updating the project: ${key}`);
        return await this.requestManager.put(`/rest/api/3/project/${key}`, updatePayload);
    }

    async restoreProject(key) {
        logger.info(`Restoring a project: ${key}`);
        return await this.requestManager.post(`/rest/api/3/project/${key}/restore`);
    }

    async getProjectsPaginated() {
        logger.info("Looking for paginated projects");
        return await this.requestManager.get("/rest/api/3/project/search");
    }

    async deleteProject(key){
        logger.info(`Deleting a project: ${key}`);
        return await this.requestManager.delete(`/rest/api/3/project/${key}`);
    }

    async getProjectStatuses(key) {
        logger.info(`Fetching all statuses for project: ${key}`);
        return await this.requestManager.get(`/rest/api/3/project/${key}/statuses`);
    }

    async getRecentProjects() {
        logger.info("Fetching recent projects");
        return await this.requestManager.get(`/rest/api/3/project/recent`);
    }
}

module.exports = new ProjectService();
