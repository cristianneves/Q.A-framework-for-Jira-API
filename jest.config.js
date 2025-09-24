module.exports = {
  testEnvironment: 'node',
  setupFilesAfterEnv: ['./jest.setup.js'],
  reporters: [
    'default',
    ['jest-html-reporter', {
      pageTitle: 'Jira API Test Report',
      outputPath: './reports/testReport.html'
    }]
  ]
};