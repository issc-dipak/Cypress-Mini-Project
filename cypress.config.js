const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    supportFile: 'cypress/support/e2e.js',
    specPattern: 'cypress/e2e/**/*.cy.js',
    env: {
      REQRES_API_KEY: 'reqres_a2f244fd11fd4b9883acca63f02235cd'
    }
  }
});
