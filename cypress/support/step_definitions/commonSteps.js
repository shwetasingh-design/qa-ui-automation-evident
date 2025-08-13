import {
    Given,
    When,
    Then,
  } from "@badeball/cypress-cucumber-preprocessor";
  
  import LoginPage from '../pages/investorPortalLoginPage'
  import ownerPortalPollsPage from '../pages/ownerPortalPollsPage'
  import AssetPage from '../pages/AssetPage'
  import helper from '../utility/helper.js'
  import testdata from '../../fixtures/testdata.json'
import ownerPortalLoginPage from "../pages/ownerPortalLoginPage";
import PortfolioPage from "../pages/PortfolioPage";
import CorporateRegistrationPage from "../pages/CorporateRegistartionPage";

  
  
  const loginPage = new LoginPage()
  const ownerLoginPage=new ownerPortalLoginPage()
  const assetPage = new AssetPage()
  const helperObj = new helper();
  const pollsPage=  new ownerPortalPollsPage();
  const portfolioPage=new PortfolioPage()
  const corpRegPage=new CorporateRegistrationPage()



  Cypress.on('uncaught:exception', (err, runnable) => {
    return false;
  });
  
  
  Given("I navigate to Investor Portal to login as an Investor", () => {
    cy.viewport('macbook-13')
    cy.clearCookies()
  
    cy.visit('/', {
      auth: {
        username: 'test@EVIDENT',
        password: 'fychiT-wuzxus-2mozpy',
      }
    });
    // loginPage.evidentLogo().should('be.visible')
    cy.wait(2000)
  
  });

  
Given(/^I navigate to Investor Portal to login as a corporate User$/, () => {
	cy.viewport('macbook-13')
    cy.clearCookies()
  
    cy.visit('/', {
      auth: {
        username: 'test@EVIDENT',
        password: 'fychiT-wuzxus-2mozpy',
      }
    });
    loginPage.evidentLogo().should('be.visible')
    cy.wait(2000)
});



Given(/^I navigate to Owner Portal to login as an AssetOwner$/, () => {
    cy.viewport('macbook-13')
    cy.clearCookies()
    cy.clearLocalStorage()
    cy.wait(2000)
  
    cy.visit('https://test.owner.evident.capital/', {
      auth: {
        username: 'test@EVIDENT',
        password: 'fychiT-wuzxus-2mozpy',
      }
    });
});


Then(/^User clicks Owner Account$/, () => {
  cy.wait(3000)
  loginPage.profileIcon().click({force:true})
  corpRegPage.ownerAccountTab().click({force:true})
  cy.wait(4000)

});


Then(/^User clicks Service Requests tab to view any request$/, () => {
  loginPage.profileIcon().click({force:true})
  corpRegPage.serviceRequestsTab().click({force:true})
});




When(/^Owner signs in with username (.*) and password (.*) in owner portal$/, (username, password) => {
  cy.wait(2000)
  ownerLoginPage.emailInputAO().type(username)
  ownerLoginPage.emailPasswordAO().type(password)
  ownerLoginPage.loginButton().click({force:true})
  cy.wait(3000)


});

Then(/^Owner user clicks an asset (.*) to edit and add Poll$/, (asseturl) => {
  cy.visit("https://test.owner.evident.capital/" + asseturl + "", {
    auth: {
      username: 'test@EVIDENT',
      password: 'fychiT-wuzxus-2mozpy',
    }
  })
})


Then(/^A verified Corporate user can navigate to team member tab an asset (.*)$/, (teamMemberUrl) => {
	cy.visit("https://test.evident.capital/user/" + teamMemberUrl + "", {
    auth: {
      username: 'test@EVIDENT',
      password: 'fychiT-wuzxus-2mozpy',
    }
  })
});


When(/^User signs in with correct username (.*) and correct password (.*)$/, (username, password) => {
  loginPage.signInOption().click()
  loginPage.emailInput().type(username)
  loginPage.emailPassword().type(password)
  loginPage.signIn().click({force:true})
  cy.wait(3000)

});


Then(/^Log out of the investor portal$/, () => {
	loginPage.profileIcon().click({force:true})
  cy.wait(1000)
  loginPage.logOutButton().click({force:true})
});



Then(/^Click Service Requests tab to view any request$/, () => {
	portfolioPage.serviceRequestsTab().click({force:true})
  cy.wait(2000)
});


Then(/^Approve (.*) request which is in (.*) state$/, (requestType,open) => {
cy.contains("td", requestType) // gives you the cell
.parent() // gives you the row
.within(($tr) => {
  // filters just that row
  cy.get("td") // finds the buttons cell of that row
    .contains(open)//matches to caseId
    .click({force:true})
});
portfolioPage.adminConfirm().click({Force:true})
cy.wait(10000)
	
});


Then(/^Reject (.*) request which is in (.*) state$/, (requestType,open) => {
  cy.contains("td", requestType) // gives you the cell
  .parent() // gives you the row
  .within(($tr) => {
    // filters just that row
    cy.get("td") // finds the buttons cell of that row
      .contains(open)//matches to caseId
      .click({force:true})
  });
  cy.wait(5000)
  portfolioPage.adminReject().click({Force:true})
  cy.wait(15000)
});



Then(/^Validate that for (.*) request (.*) status shows$/, (addMoney,status) => {
  cy.wait(5000)
	cy.contains("td", addMoney) // gives you the cell
  .parent() // gives you the row
  .within(($tr) => {
    // filters just that row
    cy.get("td") // finds the buttons cell of that row
      .contains(status)
  });
});



Then(/^Tokenize request type with approved status can be seen by the admin$/, () => {
  cy.wait(2000)
  cy.contains("td", "Tokenize") // gives you the cell
.parent() // gives you the row
.within(($tr) => {
  // filters just that row
  cy.get("td") // finds the buttons cell of that row
    .contains("Approved")
});
	
});


Then(/^As an Investor user see the service requests tab and has read access to the enteries of service request$/, () => {
  cy.wait(2000)
  loginPage.profileIcon().click({force:true})
  cy.wait(100)
  corpRegPage.serviceRequestsTab().click({force:true})
  cy.wait(4000)
  cy.get('.q-table').should('not.have.data','In Progress')
});

Then(/^As an Owner user can see the service requests tab and has all access to the enteries of service request$/, () => {
  cy.wait(2000)
  loginPage.profileIcon().click({force:true})
  corpRegPage.ownerAccountTab().click({force:true})
  cy.wait(500)
  loginPage.profileIcon().click({force:true})
  cy.wait(500)
  corpRegPage.serviceRequestsTab().click({force:true})
  cy.wait(4000)
  cy.get('.q-table').should('have.data','In Progress')
});



