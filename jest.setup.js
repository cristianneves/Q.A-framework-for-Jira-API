const logger = require('./core/logger');

beforeAll(() => {
  logger.info('Starting test suite execution', { 
    service: 'jira-api-test',
    timestamp: new Date().toISOString()
  });
}, 10000);

afterAll(() => {
  logger.info('Completed test suite execution', { 
    service: 'jira-api-test',
    timestamp: new Date().toISOString()
  });
}, 10000);
