

class ownerPortalLoginPage {

    emailInputAO() {
      return cy.xpath("//input[@name='email' and @type='email']")
    }
    emailPasswordAO() {
      return cy.xpath("//input[@name='password' and @type='password']")
    }

    loginButton(){
      return cy.xpath("//span[@class='block' and contains(.,'Login')]")    }

    EVIDENT(){
      return cy.get('.q-img__image.q-img__image--without-transition.q-img__image--loaded')
    }

 }
 export default ownerPortalLoginPage