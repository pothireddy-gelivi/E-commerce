module.exports = {
  testEnvironment: "node",
  coveragePathIgnorePatterns: ["/node_modules/"],
  testMatch: ["**/tests/**/*.test.js"],
  collectCoverageFrom: ["src/**/*.js", "!src/server.js", "!src/app.js"],
  verbose: true,
  forceExit: true,
  clearMocks: true,
  testTimeout: 10000,
};
