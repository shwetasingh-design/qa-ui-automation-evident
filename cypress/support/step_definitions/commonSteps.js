// import {
//     Given,
//     When,
//     Then,
//   } from "@badeball/cypress-cucumber-preprocessor";
  


  import { Given, Then } from "@badeball/cypress-cucumber-preprocessor";
  import LoginPage from '../pages/InvestorLoginPage'

// If your page object exports an instance instead of the class, use:
// import loginPage from "../../support/pageObjects/investorLoginPage";
// and replace `loginPage` usages below accordingly.
const loginPage = new LoginPage();

// Existing shared step
Given("I am on the Evident sign in page", () => {
  cy.visit(Cypress.env("INVESTOR_LOGIN_URL") || "/auth/login");
  loginPage.signInLabel().should('be.visible');
  loginPage.welcomeBackLabel().should("be.visible");
});

// Helper to safely build regex
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// NEW: header + helper text validation
Then("I should see the header {string} and helper text {string}", (header, helper) => {
  // Header: look in semantic headings or any role="heading"
  cy.contains("h1, h2, [role='heading'], div", new RegExp(`^${esc(header)}$`, "i"))
    .should("be.visible");

  // Helper text just below header (or anywhere visible on page)
  cy.contains(new RegExp(`^${esc(helper)}$`, "i"))
    .should("be.visible");
});
