import {
    Given,
    When,
    Then,
  } from "@badeball/cypress-cucumber-preprocessor";

  require("cypress-plugin-tab");
  
  import LoginPage from '../pages/investorPortalLoginPage'
  import AssetPage from '../pages/AssetPage'
  import helper from '../utility/Helper.js'
  import testdata from '../../fixtures/testdata.json'
  import ownerPortalPollsPage from '../pages/ownerPortalPollsPage'
  import moment from 'moment';
  moment().format();
  
  
  const loginPage = new LoginPage()
  const assetPage = new AssetPage()
  const helperObj = new helper();
  const pollsPage=  new ownerPortalPollsPage();


var currentTime=helperObj.getDateTime()
var futureDateAndTime=helperObj.futureDateAndTime()
  
  Then(/^Owner enters details for Poll$/, () => {
    cy.wait(3000)
    pollsPage.pollsTab().click({force:true})
    pollsPage.addPollButton().click()
  
    pollsPage.pollTitle().type(testdata.pollTitle)
    pollsPage.pollShortDescription().type(testdata.pollShortDescription)
    pollsPage.pollLongDescription().type(testdata.pollLongDescription)
    pollsPage.startDate().type(currentTime)
    pollsPage.endDate().type(futureDateAndTime)
    cy.wait(3000)
  
  
  });


  
Then(/^User clicks Save As draft button$/, () => {
	pollsPage.saveAsDraft().click({force:true})
  cy.wait(4000)
    pollsPage.question1Title().should('be.visible')

});


Then(/^User enters Question1 and description1$/, () => {
   pollsPage.question1().type(testdata.Question1)
   pollsPage.question1Description().type(testdata.QuestionDescription1)
});

Then(/^User enters Question2 and description2$/, () => {
  pollsPage.question2().type(testdata.Question2)
  pollsPage.question2Description().type(testdata.QuestionDescription2)
});


Then(/^User enters options for question1 and clicks save button$/, () => {
	  pollsPage.option1().clear().type(testdata.option1)
    pollsPage.option2().clear().type(testdata.option2)
    pollsPage.addOptionButton().click({force:true})
    pollsPage.option3().clear().type(testdata.option3)
    cy.wait(1000)
    pollsPage.savePoll().click({force:true})
    cy.wait(5000)

});


Then(/^User clicks add question button$/, () => {
  pollsPage.addQuestion().click({force:true})
  cy.wait(2000)
});

Then(/^User enters options for question2 and clicks save button$/, () => {
  pollsPage.option11().type(testdata.option1)
  pollsPage.option12().type(testdata.option2)
  pollsPage.addOptionButton().click()
  pollsPage.option13().type(testdata.option3)
  pollsPage.savePoll().click({force:true})

});


Then(/^User publishes the poll$/, () => {
	pollsPage.publish().click({force:true})
  pollsPage.okButtonToPublish().click({force:true})
  cy.wait(4000)
  pollsPage.publishedPoll().should('be.visible')
});


Then(/^User publishes duplicate poll$/, () => {
	pollsPage.publish().click({force:true})
  pollsPage.okButtonToPublish().click({force:true})
  cy.wait(1000)
});


Then(/^User gets notification message that poll cannot be published$/, () => {
	pollsPage.notificationMessage().should('be.visible')
});

Then(/^Investor sees the Published Poll$/, () => {
	pollsPage.pollsKnowMore().should('be.visible')
  pollsPage.publishedPoll().should('be.visible')
  pollsPage.pollText(testdata.pollTitle).should('be.visible')
  pollsPage.viewPollInvestor().should('be.visible')

});


Then(/^Investor clicks view poll to get the poll details$/, () => {
  pollsPage.viewPollInvestor().click()
  pollsPage.viewPollDetails().should('be.visible')
  pollsPage.publishedDetails().should('be.visible')
  pollsPage.closePollDetails().click({force:true})

});


