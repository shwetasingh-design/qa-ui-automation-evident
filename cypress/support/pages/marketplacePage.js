
export default class InvestorLoginPage{
  //searchLabel
  searchLabel() {
    return cy.get("input[name='search']");
  }

  dealStatusLabel() {
    return cy.get("span:contains('Deal status')");
  }

verticalsButton() {
  return cy.get('button[aria-label*="Verticals"]');
}

moreFilters(){
    // return cy.get("//span[@class='block' and contains(.,'More filters')]")
    return cy.get('.q-toolbar > .q-btn--unelevated > .q-btn__content > .q-icon')
}
// moreFiltersButton() {
//   return cy.contains("button, [role='button'], .q-btn", /^More filters$/i);
// }

filtersLabel(){
  return cy.get("div:contains('Filters')")
}

activeFilters(keyName){
  cy.get('.filter-item.active:has(> span:contains("'+keyName+'"))')
}

portfolioLabel() {
  return cy.get("div:contains('Portfolio')") 
}

  // All visible left-nav items (adjust selector to your markup as needed)
  ordersTransactionsLabel() {
    return cy.get("div:contains('Orders & Transactions')")
  }


  assetSearchLabel(){
  return cy.get("input[name='search']")
}


}