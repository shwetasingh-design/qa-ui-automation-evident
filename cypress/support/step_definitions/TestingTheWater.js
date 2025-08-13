import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import CampaignPage from "../pages/CampaignPage";
import helper from "../utility/helper";
const words = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "k"];
const campaignPage = new CampaignPage();
const helperObj = new helper();
const assetName=helperObj.generateRandomWord(words, 4);
const assetDesc=helperObj.generateRandomWord(words, 5);
let dashboardUrl;
const url='https://test.evident.capital/owner/assets/264/dashboard'



Then(/^Click Create Asset button$/, () => {
	campaignPage.createAsset().click({force:true})
  cy.wait(2000)
});


Then(/^Select commitment radio button$/, () => {
	campaignPage.commitmentRadioButton().click({force:true})
});


Then(/^Enter the values of the asset form$/, () => {
	campaignPage.assetNameTextField().type('cyAsset'+assetName)
  campaignPage.descriptionTextField().type('cyAssetDesc'+assetDesc)
   campaignPage.assetLocation().click()
   campaignPage.listBox().contains('Albania').click()
  campaignPage.assetCategory().click()
  campaignPage.listBox().contains('Real estate').click()
  campaignPage.assetImpact().click()
  campaignPage.listBox().contains('Connected Communities').click()
  campaignPage.saveButton().click({force:true})
  cy.wait(2000)

});

// Then(/^Send Invite requests to (.*)$/, (email) => {
// 	portfolioPage.firstName().type('Shweta',{force:true})
//   portfolioPage.inviteFriendEmail().type(email,{force:true})
//   portfolioPage.sendInvite().click({force:true})
//   portfolioPage.checkCircleNotification().should('be.visible')
// });


Then(/^Validate that asset is created and user is brought to dashboard$/, () => {
  campaignPage.dashboardText().click({force:true})
  cy.url().then(url => dashboardUrl=url)

});


Then(/^Go to dashboard of the created asset$/, () => {
	cy.visit(url)
  cy.wait(1000)
});


Then(/^Click Launch Campaign$/, () => {
	campaignPage.launchCampaign().click({force:true})
  cy.wait(2000)
});


Then(/^fill the details in Launch Campaign form$/, () => {
	campaignPage.launchCampaign().type("cycampaign"+assetName)
});








