// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
import "cypress-ntlm-auth/dist/commands";

Cypress.Commands.add('dataCy', (value) => {
  return cy.get(`[data-cy=${value}]`);
});

Cypress.Commands.add('isExistElement', selector => {
  cy.get('.q-table').then(($el) => {
    if ($el.has(selector)) {
      return true
    } else {
      return false
    }
  })
});


