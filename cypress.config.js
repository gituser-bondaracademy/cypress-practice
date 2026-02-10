const { defineConfig } = require("cypress");
require('dotenv').config()

module.exports = defineConfig({
  allowCypressEnv: false,
  env: {
    email: process.env.EMAIL,
    password: process.env.PASSWORD,
  },
  viewportWidth: 1920,
  viewportHeight: 1080,
  pageLoadTimeout: 60000,
  defaultCommandTimeout: 10000,

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    baseUrl: 'https://petclinic.bondaracademy.com',
  }
});
