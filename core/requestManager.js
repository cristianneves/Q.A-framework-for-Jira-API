const axios = require("axios");
const logger = require("./logger");
const { configuration, environment } = require("./environment");

class RequestManager {
  constructor(baseURL = environment.base_url, authUser = environment.jira_user, authToken = environment.jira_token) {
    if (RequestManager.instance) return RequestManager.instance;

    this.client = axios.create({
      baseURL,
      auth: {
        username: authUser,
        password: authToken
      },
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      timeout: configuration.timeout || 10000
    });

    this.client.interceptors.request.use(
      (config) => {
        logger.info(`Request: ${config.method.toUpperCase()} ${config.url}`);
        return config;
      },
      (error) => {
        logger.error(`Request error: ${error.message}`);
        return Promise.reject(error);
      }
    );

    this.client.interceptors.response.use(
      (response) => {
        logger.info(`Response: ${response.config.method.toUpperCase()} ${response.config.url} - Status: ${response.status}`);
        return response;
      },
      (error) => {
        if (error.response) {
          logger.error(`Response error: ${error.config.method.toUpperCase()} ${error.config.url} - Status: ${error.response.status}`);
        } else {
          logger.error(`Network error: ${error.message}`);
        }
        return Promise.resolve(error);
      }
    );

    RequestManager.instance = this;
  }

  static getInstance() {
    if (!RequestManager.instance) {
      RequestManager.instance = new RequestManager();
    }
    return RequestManager.instance;
  }

  async get(endpoint, params = {}) {
    return this.client.get(endpoint, { params });
  }

  async post(endpoint, data = {}) {
    return this.client.post(endpoint, data);
  }

  async put(endpoint, data = {}) {
    return this.client.put(endpoint, data);
  }

  async delete(endpoint) {
    return this.client.delete(endpoint);
  }
}

module.exports = RequestManager;
