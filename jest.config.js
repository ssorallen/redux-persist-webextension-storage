module.exports = {
  testEnvironment: "node",
  transform: {
    "^.+\\.js$": "babel-jest"
  },
  transformIgnorePatterns: [
    "/node_modules/"
  ],
  testPathIgnorePatterns: [
    "/dist/",
    "/node_modules/"
  ]
};
