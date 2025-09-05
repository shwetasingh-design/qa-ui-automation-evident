// cypress/support/pages/InvestorLoginPage.js

export default class InvestorLoginPage{
  // dropdown “chip” text
  selectDropdownText() {
    return cy.get('span.ellipsis');
  }

  // dropdown icon inside a Quasar field
  selectDropdownClickAction() {
    return cy.get("div[class*='q-field'] i[class*='q-icon']");
  }

  // the 2nd “Individual Investor” option (index 1 because 0-based)
  selectIndInvestor() {
    return cy.contains('span', 'Individual Investor').eq(1);
  }

  // email input (prefer aria-label; fall back to quasar classes)
  enterEmailAddress() {
    return cy.get("input[aria-label='Email address'], input.q-field__native.q-placeholder[type='email']").first();
  }

  // “By signing up…” note
  bySigningUpLabel() {
    return cy.contains('div.text-body-sm.text-disabled', /by signing up/i);
  }

  // “Sign in” link (bottom link)
  signInLink() {
    return cy.contains('a', /^sign in$/i);
  }

  // “Sign in” heading
  signInLabel() {
    return cy.contains('h1, [role="heading"], div', /^sign in$/i);
  }

  // “Welcome back.” helper text
  welcomeBackLabel() {
    return cy.contains('div', /^welcome back\.$/i);
  }

  openaccountLabel(){

    return cy.get("div:contains('Open your account to access bold alternative investments and shape what’s next.')");
  }



  // email input (alternate)
  emailAddressSignIn() {
    return cy.get("input[aria-label='Email address']");
  }

  // password input
  enterPassword() {
    return cy.get("input[aria-label='Password'], input[type='password']").first();
  }

  // primary Sign in button
  signInButton() {
    return cy.contains("button,[role='button']", /^sign in$/i);
  }
  
  marketPlace(){
    return cy.get("i:contains('dashboard')")
  }

  portfolio(){
    return cy.get("div:contains('Portfolio')")
  }

    ordersAndTransactions() {
    // left-nav or header “Orders & Transactions”
    return cy.get("div:contains('Orders & Transactions')")
  }


}


