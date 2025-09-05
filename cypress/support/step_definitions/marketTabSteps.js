import { Then,When } from "@badeball/cypress-cucumber-preprocessor";
import MarketPlacePage from "../pages/marketplacePage"; // adjust path if needed

const marketPage = new MarketPlacePage();
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/* ------------ steps from your feature ------------ */

// And I should see the Market search placeholder "Search by asset names..."
Then("I should see the Market search placeholder {string}", (text) => {
  marketPage
    .searchLabel()
    .should("be.visible")
    .invoke("attr", "placeholder")
    .should("match", new RegExp(esc(text), "i"));
});

// And I should see the top tab "Deal status"
Then('I should see the top tab "Deal status"', () => {
  marketPage.dealStatusLabel().should("be.visible");
});

// And I should see the top tab "Verticals"
Then('I should see the top tab "Verticals"', () => {
  marketPage.verticalsButton().should("be.visible");
});

// And I should see the top tab "More filters"
Then('I should see the top tab "More filters"', () => {
  marketPage.moreFilters().should("be.visible");
});

Then('I should left navigation having "Portfolio"', () => {
  marketPage.portfolioLabel().should("be.visible");
});


Then('I should left navigation having "Orders & Transactions"', () => {
  marketPage.ordersTransactionsLabel().should("be.visible");
});


When("I search for asset name {string}", (assetName) => {
 marketPage.searchLabel().clear().type(`${assetName}{enter}`);
});

When('I click Deel Status dropdown',() => {
  marketPage.dealStatusLabel().eq(0).click()
  });

When("I select {string} from {string}", (option, filterType) => {
  cy.contains("div", option).click();
     cy.get('body').type('{esc}');

});
When('I click Verticals dropdown',() => {
  marketPage.verticalsButton().click()
 });



When("I open the {string} menu", (menuName) => {
  cy.wait(100)
  marketPage.moreFilters().eq(0).click()
  // cy.contains("button, [role='button'], .q-btn", /^More filters$/i).click();

  marketPage.filtersLabel().should('be.visible')
});

Then("I should see {string} filter applied", (filterName) => {
  marketPage.activeFilters(filterName).should(be.visible)
});

Then("I should see an asset card for {string}", (assetName) => {
  cy.get('[data-testid="asset-card"]').should("contain", assetName);
});
