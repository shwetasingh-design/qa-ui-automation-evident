import {
  Given,
  When,
  Then,
} from "@badeball/cypress-cucumber-preprocessor";

import LoginPage from '../pages/investorPortalLoginPage'
import CorpRegister from '../pages/CorporateRegistartionPage'
import AssetPage from '../pages/AssetPage'
import helper from '../utility/helper'
import testdata from '../../fixtures/testdata.json'


const loginPage = new LoginPage()
const assetPage = new AssetPage()
const helperObj = new helper();
const corpRegister = new CorpRegister();

var userName=helperObj.stringGen(10) + "@" + helperObj.stringGen(5) + "." + helperObj.stringGen(3,true)


When(/^User joins in with correct username and correct password (.*)$/, (password) => {
  loginPage.joinButton().click({force:true})
  cy.wait(3000)
  var userName=helperObj.stringGen(10) + "@" + helperObj.stringGen(5) + "." + helperObj.stringGen(3,true)
  loginPage.registerEmailInput().type(userName)
  loginPage.registerEmailPassword().type(password)
  loginPage.accessCode().type('ev852',{force:true})
  loginPage.checkboxes().click({ multiple: true, force: true })
  loginPage.createAccount().click({force:true})
  cy.wait(2000)
  loginPage.verificationcode().type(123456)
  loginPage.proceedButton().click({force:true})
  loginPage.arrowOfCountryOfResidence().click()
  loginPage.countrySelect().click({force:true})
  loginPage.proceedButton().click()
  loginPage.toggle().click({ multiple: true, force: true })
  loginPage.proceedButton().click({ multiple: true, force: true })
  cy.wait(3000)
  // loginPage.evidentLogo().should('be.visible')


});


When(/^Corporate joins in with correct username and correct password (.*)$/, (password) => {
  organisationName=helperObj.orgName();
  var userName=helperObj.stringGen(10) + "@" + helperObj.stringGen(5) + "." + helperObj.stringGen(3,true)
  var registrationNbr=helperObj.stringGen(4)
  corpRegister.joinButton().click({force:true})
  cy.wait(5000)
  corpRegister.corporateRegister().click({force:true})
  corpRegister.email().type(userName)
  corpRegister.password().type(password)
  corpRegister.orgName().type(organisationName)
  corpRegister.orgRegNumber().type(registrationNbr)
  corpRegister.countryOfRegistrationDropDown().click({force:true})
  corpRegister.countryDropDownList().contains('Algeria').click({force:true})
  loginPage.accessCode().type('ev852',{force:true})
  corpRegister.checkboxes().eq(0).click({force:true})
  corpRegister.checkboxes().eq(1).click({force:true})
  corpRegister.createAccount().click({force:true})
  cy.wait(10000)
  loginPage.verificationcode().type(123456)
  loginPage.proceedButton().click({force:true})
  loginPage.toggle().eq(0).click({force:true})
  loginPage.toggle().eq(1).click({force:true})
  loginPage.proceedButton().click({force:true})
  cy.wait(3000)
  // loginPage.evidentLogo().should('be.visible')
	
});


Then(/^User clicks Security Tab$/, () => {
  // corpRegister.profileImage().click({force:true})
  loginPage.profileIcon().click({force:true})
  corpRegister.securityTab().click({force:true})
  cy.wait(2000)
});


Then(/^User clicks change password to change the old password (.*) with new password (.*)$/, (password,newPassword) => {
	corpRegister.changePassword().click({force:true})
  corpRegister.currentPassword().type(password)
  corpRegister.newPassword().type(newPassword)
  corpRegister.proceedChangePassword().click({force:true})
  cy.wait(5000)
  corpRegister.joinButton().should('be.visible')

});


