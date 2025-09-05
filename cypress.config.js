const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const { addCucumberPreprocessorPlugin } =
  require("@badeball/cypress-cucumber-preprocessor");
const { createEsbuildPlugin } =
  require("@badeball/cypress-cucumber-preprocessor/esbuild");

module.exports = defineConfig({
  e2e: {
    viewportWidth: 1280,  // 13" Air
    viewportHeight: 800,
    baseUrl: "https://uat.evident.capital",
    specPattern: "cypress/e2e/features/*.feature",
    // If you keep steps in cypress/step-definitions/*.js, tell the plugin:
    cucumber: {
      stepDefinitions: ["cypress/step-definitions/**/*.js"],
    },
    env: {
      INVESTOR_LOGIN_URL: "/auth/login",     // then cy.visit('/auth/login') works via baseUrl
      LOGIN_SUCCESS_URL_PART: "/dashboard",
    },
    retries: { runMode: 2, openMode: 0 },

    async setupNodeEvents(on, config) {
      // 1) register the cucumber plugin
      await addCucumberPreprocessorPlugin(on, config);

      // 2) wire up esbuild with the cucumber plugin
      on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        })
      );

      return config;
    },
  },

  // Optional: Dashboard & artifacts
  // projectId: "YOUR_CYPRESS_PROJECT_ID",
  // videosFolder: "cypress/artifacts/videos",
  // screenshotsFolder: "cypress/artifacts/screenshots",
});
