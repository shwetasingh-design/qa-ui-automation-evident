import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import Login from '../pages/InvestorLoginPage';

const login= new Login();

// Given('I am on the Evident sign in page', () => {
//   cy.visit(Cypress.env('INVESTOR_LOGIN_URL') || '/auth/login');

//   login.signInLabel().should('be.visible');

//   login.welcomeBackLabel().should('be.visible');
// });

When('I enter email {string}', (email) => {
  login.enterEmailAddress().clear().type(email);
});

When('I enter password {string}', (pwd) => {
  login.enterPassword().clear().type(pwd, { log: false });
});

When('I click the {string} button', (btn) => {
  // reuse the page object button when it's Sign in; fallback to generic text
  if (/^sign in$/i.test(btn)) {
    login.signInButton().click();
  } else {
    cy.contains("button,[role='button']", new RegExp(`^${btn}$`, 'i')).click();
  }
});

Then("the login outcome should be {string}", (expected) => {

  if (expected === "market") {
    // navigated away from login
   cy.url({ timeout: 20000 }).should('not.include', '/auth/login');

    // validate key UI on the Market page (from your screenshot)
    login.marketPlace().should("be.visible");
    login.portfolio().should("be.visible")
    login.ordersAndTransactions().should("be.visible")

  } else if (expected === "invalid_credentials") {
    cy.contains(ERR_RX, { timeout: 10000 }).should("be.visible");
    cy.location("pathname").should("include", "/auth/login");
  } else {
    throw new Error(`Unknown expectation "${expected}". Use "market" or "invalid_credentials".`);
  }
});

