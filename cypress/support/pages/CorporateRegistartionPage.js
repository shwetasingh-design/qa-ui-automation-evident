

class CorporateRegistrationPage {


  getTableColData(index) {
    return cy.get(`tr td:nth-child(${index})`)
  }

    joinButton(){
      return cy.dataCy('header-join-btn')
    }

    corporateRegister() {
        // return cy.get('[data-cy="register-toggle-btn"] > .q-btn__content > .block')
        return cy.dataCy('register-toggle-btn')
    }

    email() {
      return cy.xpath("//input[@name='email']")
    }
    password() {
      return cy.xpath("//input[@name='password']")
    }

    orgName(){
        return cy.xpath("//input[@name='company-name']")
    }

    orgRegNumber(){
        return cy.xpath("//input[@name='registration-number']")
    }

    countryOfRegistrationDropDown(){
        // return cy.dataCy("company-registration-country")
        return cy.get('.e-select > .q-field > .q-field__inner > .q-field__control > .q-field__append > .q-icon')
    }

    countryDropDownList(){
        return cy.xpath("//div[@class='q-virtual-scroll__content']")
    }

    checkboxex(){
        return cy.xpath("//label//div[@class='q-checkbox__bg absolute']")
    }


    orgName(){
        return cy.xpath("//input[@name='company-name']")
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
      return cy.xpath("//span[@class='block' and contains(.,'Create Account')]")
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
 
    createAccount(){
        return cy.dataCy("register-submit-btn")
    }

    toggle(){
        return cy.xpath("//div[@class='q-toggle__thumb absolute flex flex-center no-wrap']")
    }

    profileImage(){
        // return cy.xpath("//span[@class='q-btn__content text-center col items-center q-anchor--skip justify-center row']//img[@class='q-img__image q-img__image--with-transition q-img__image--loaded']")

       return cy.get('.q-btn__content > .q-avatar > .q-avatar__content > .q-img > .q-img__container > .q-img__image')
    }

    securityTab(){
        return cy.xpath("//div[normalize-space()='Security']")
    }

    serviceRequestsTab(){
      return cy.xpath("//div[normalize-space()='Service requests']")
    }

    ownerAccountTab(){
      return cy.xpath("//a[@class='q-item q-item-type row no-wrap q-item--clickable q-link cursor-pointer q-focusable q-hoverable text-paragraph text-highlight-text']//div[@class='q-item__section column q-item__section--main justify-center'][normalize-space()='Owner Account']")
    }

    changePassword(){
        return cy.xpath("//span[contains(text(),'Change Password')]")
    }

    currentPassword(){
        return cy.xpath("//input[@name='current-password']")

    }

    newPassword(){
        return cy.xpath("//input[@name='new-password']")
    }

    proceedChangePassword(){
        return cy.get('.justify-end > [data-cy="change-password-btn"] > .q-btn__content > .block')
    }

 }
 export default CorporateRegistrationPage