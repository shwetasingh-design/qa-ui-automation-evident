import {
    Given,
    When,
    Then,
  } from "@badeball/cypress-cucumber-preprocessor";
  
  import LoginPage from '../pages/investorPortalLoginPage'
  // import LoginPage from '../pages/investorPortalLoginPage'
  import ownerPortalPollsPage from '../pages/ownerPortalPollsPage'
  import AssetPage from '../pages/AssetPage'
  import helper from '../utility/helper.js'
  import testdata from '../../fixtures/testdata.json'
import ownerPortalLoginPage from "../pages/ownerPortalLoginPage";
import PortfolioPage from "../pages/PortfolioPage";
import TeamMembersPage from "../pages/TeamMembersPage";

  
  
  const loginPage = new LoginPage()
  const ownerLoginPage=new ownerPortalLoginPage()
  const assetPage = new AssetPage()
  const helperObj = new helper();
  const pollsPage=  new ownerPortalPollsPage();
  const portfolioPage=new PortfolioPage()
  const teamMembersPage=new TeamMembersPage()

  var email=helperObj.name()+"@gmail.com"



Then(/^Validate the column names$/, (table) => {
	table.hashes().forEach((element) => {
        teamMembersPage.columnNames(element.ColumnNames).should('be.visible')

    }) 
});


Then(/^Click edit role for the user (.*)$/, (teamMemberName) => {
    cy.contains("td", teamMemberName) // gives you the cell
    .parent() // gives you the row
    .within(($tr) => {
      // filters just that row
      teamMembersPage.manageAcctsIcon().eq(1).should('be.visible') // finds the buttons cell of that row
        .click({force:true})
    });
    teamMembersPage.EditRoleHeader().should('exist')
    
	
});

Then(/^Provide required access (.*) to the Team member (.*)$/, (roleNum,levelCount) => {

    // cy.wait(1000)
    // cy.contains('Fund Manager (can deposit/withdraw funds)').scrollIntoView().should("be.visible")

    teamMembersPage.roles(roleNum).check({force:true})
    cy.wait(1000)
     
	
});


Then(/^Click save button$/, () => {
	teamMembersPage.saveButton().click({force:true})
  cy.wait(3000)
});


Then(/^Validate that user as (.*) is not able to access Team members tab (.*)$/, (role,teamMemberUrl) => {
    cy.visit("https://test.evident.capital/user/" + teamMemberUrl + "", {
        auth: {
          username: 'test@EVIDENT',
          password: 'fychiT-wuzxus-2mozpy',
        }
      })

      cy.wait(2000)

     
teamMembersPage.notAuthorizedHeader().contains('Not Authorized')

teamMembersPage.okButton().click({force:true})
});




Then(/^Validate that user as (.*) is not able to add or update the asset (.*)$/, (role,assetUrl) => {
    cy.visit("https://test.owner.evident.capital/" + assetUrl + "", {
        auth: {
          username: 'test@EVIDENT',
          password: 'fychiT-wuzxus-2mozpy',
        }
      })
   
teamMembersPage.notAuthorizedHeader().contains('Not Authorized')

teamMembersPage.okButton().click({force:true})
});



Then(/^Remove  access as (.*) to the Team member (.*)$/, (roleNum,levelCount) => {

    teamMembersPage.roles(roleNum).click({force:true})
	
    // teamMembersPage.checkBox(levelCount).then(($ele)=>{
    //     if (($ele).prop('checked')==true){ 
    //         teamMembersPage.roles(roleNum).click({force:true})
    //     }
    // });

});



Then(/^Asset Manager user clicks an asset (.*) to update$/, (assetUrl) => {
	cy.visit("https://test.owner.evident.capital/" + assetUrl + "", {
        auth: {
          username: 'test@EVIDENT',
          password: 'fychiT-wuzxus-2mozpy',
        }
      })

      cy.wait(2000)

     
teamMembersPage.assetDescription().clear().type(testdata.assetDesciption)
cy.wait(5000)

teamMembersPage.saveAssetUpdate().click({force:true})
});



Then(/^Click Add Member button and provide email$/, (roleNum) => {
	teamMembersPage.addMember().click()
  teamMembersPage.enterEmail().type(email)

});


Then(/^Archive the team member$/, () => {
  teamMembersPage.archive().last().click({force:true})
  teamMembersPage.okArchive().click({force:true})
  teamMembersPage.archivedMemberTable().contains('td',email)
	
});


Then(/^Team Manager can edit the role of another member$/, () => {
	teamMembersPage.manageAccounts().eq(2).click({force:true})
  cy.wait(3000)
});










