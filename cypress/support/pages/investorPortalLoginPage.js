

class investorPortalLoginPage {

    evidentLogo(){
      return cy.dataCy('evident-logo-link')
    }

    individualInvestment() {
       return cy.get("[aria-label='as an individual']")
    }
    emailInput() {
      // return cy.xpath("//input[@name='email' and @placeholder='Email address']")
      return cy.dataCy('email-sign_in')
    }
    emailPassword() {
      // return cy.xpath("//input[@name='password' and @placeholder='Password']")
      return cy.dataCy('password-sign_in')
    }

    accessCode(){
      // return cy.get("input[name='accessCode']")
      return cy.dataCy('inviteCode-join')
    }

    signInOption(){
      return cy.dataCy('header-login-btn')
    }

    signIn(){
       return cy.get("span[class='block']").contains('Sign In')
    }

    joinButton(){
      return cy.dataCy('header-join-btn')
    }

    registerEmailInput() {
      return cy.xpath("//input[@name='email' and @type='email']")
    }
    registerEmailPassword() {
      return cy.xpath("//input[@name='password' and @type='password']")
    }

    individualRadioButton(){
      return cy.get('div[aria-label="as an individual"]').find('svg')
      .should('have.attr', 'width', '24')
      .and('have.attr', 'height', '24')
      .find('path')
    }

    // checkboxes(){
    //   return cy.get('div.q-checkbox__bg.absolute').find('svg')
    //   .should('have.attr', 'width', '24')
    //   .and('have.attr', 'height', '24')
    //   .find('path')
    // }

    // checkboxes(){
    //   return cy.get('div.q-checkbox__bg.absolute').find('svg')
    //   .find('path')
    // }

    checkboxes(){
      return cy.get('div.q-checkbox__bg.absolute')
    }

    createAccount(){
      // return cy.xpath("//span[@class='block' and contains(.,'Create Account')]")
      return cy.dataCy('register-submit-btn')
    }

    verificationcode(){
      return cy.xpath("//input[@class='q-field__native q-placeholder' and @type='text']")
    }

    proceedButton(){
      return cy.xpath("//span[@class='block' and contains(.,'Proceed')]")
    }
    arrowOfCountryOfResidence(){
      return cy.xpath("//I[@class='q-icon notranslate material-icons q-select__dropdown-icon' and contains(.,'keyboard_arrow_down')]")
    }

    countrySelect(){
      return cy.xpath("//div[@class='q-item__label' and contains(.,'Afghanistan')]")
    }

    toggle(){
      return cy.xpath("//div[@class='q-toggle__thumb absolute flex flex-center no-wrap']")
    }

    profileIcon(){
      return cy.xpath("//span[@class='q-btn__content text-center col items-center q-anchor--skip justify-center row']//img[@class='q-img__image q-img__image--with-transition q-img__image--loaded']")
      // return cy.get('.q-btn__content > .q-avatar > .q-avatar__content > .q-img > .q-img__container > .q-img__image')
      // return cy.get('#q-app > div.q-layout.q-layout--standard > header > div > div.flex.items-center.justify-between.app-container > div.app-header__navbar-lg.flex.items-center.gt-md > button > span.q-btn__content.text-center.col.items-center.q-anchor--skip.justify-center.row > div div.q-img__container.absolute-full > img')
    }

    logOutButton(){
      return cy.dataCy('header-logout-btn')
      //span[contains(text(),'logout')]
    }
 
 }
 export default investorPortalLoginPage