import {
  Given,
  When,
  Then,
} from "@badeball/cypress-cucumber-preprocessor";

import LoginPage from '../pages/investorPortalLoginPage'
import AssetPage from '../pages/AssetPage'
import helper from '../utility/Helper.js'
import testdata from '../../fixtures/testdata.json'


const loginPage = new LoginPage()
const assetPage = new AssetPage()
const helperObj = new helper();



// When(/^User signs in with correct username (.*) and correct password (.*)$/, (username, password) => {
//   loginPage.signInOption().click()
//   loginPage.emailInput().type(username)
//   loginPage.emailPassword().type(password)
//   loginPage.signIn().click()
//   cy.wait(1000)

// });

Then(/^Investor user clicks an asset (.*) to trade$/, (asseturl) => {
  cy.visit("/" + asseturl + "", {
    auth: {
      username: 'test@EVIDENT',
      password: 'fychiT-wuzxus-2mozpy',
    }
  })

})



Then(/^Validate that AssetName (.*) shows$/, (assetname) => {
  cy.wait(4000)
  assetPage.assetName().should('be.visible')
  assetPage.assetName().contains(assetname)
  cy.wait(3000)

})



Then(/^User clicks place your order button and places a Buy offer$/, (assetname) => {
  cy.wait(1000)
  assetPage.investNow().click({ force: true })
  cy.wait(1000)
  assetPage.placeYourOrder().scrollIntoView().should("be.visible").click({ force: true });
  // assetPage.scrollIntoView().placeYourOrder().click({ force: true })
  assetPage.placeYourOfferTitle().should('be.visible')
  assetPage.buyTab().click()
  assetPage.buyingText().should('be.visible')
  // assetPage.pricePerUnit().type(1)
  // assetPage.units().type(1)
  assetPage.pricePerUnit().clear().type(1,{ force: true }).focus()
  cy.wait(2000)  
  assetPage.units().clear().wait(1000).type(1,{ force: true }).focus()
  assetPage.pricePerUnit().clear().type(1,{ force: true }).focus()
  // assetPage.offerValues().eq(0).contains("$1.00")
  // assetPage.offerValues().eq(1).contains("$0.02")
  // assetPage.offerValues().eq(2).contains("$1.02")

  assetPage.tradeValue().contains("$1.00")
  assetPage.fees().contains("$0.02")
  assetPage.totalAmount().contains("$1.02")
  // assetPage.balance().contains('$6,867.98')
  assetPage.balance().should('not.be.empty')
  // assetPage.expiry().contains('Expiry')
  assetPage.expiryDate().should('be.visible')
  // assetPage.expiryDate()
  //   .invoke('val')
  //   .then(text => {
  //     expect(text).to.equal(helperObj.formatThedate())
  //   })

    assetPage.placeBuyOffer().click({force:true})
    cy.wait(5000)
    assetPage.confirmBuy().should('be.visible')
    assetPage.makeOffer().click()
    cy.wait(5000)
})

Then(/^User clicks place your order button and places a Sell offer$/, (assetname) => {
  cy.wait(1000)
  assetPage.investNow().click({ force: true })
  cy.wait(3000)
  assetPage.placeYourOrder().click({ force: true })
  assetPage.placeYourOfferTitle().should('be.visible')
  assetPage.sellTab().click({ force: true })
  assetPage.sellingText().should('be.visible')
  assetPage.pricePerUnit().clear().type(5,{ force: true }).focus()
  cy.wait(2000)  
  assetPage.units().clear().wait(1000).type(1,{ force: true }).focus()
  assetPage.pricePerUnit().clear().type(5,{ force: true }).focus()

    cy.wait(1000)
  //   assetPage.offerValues().eq(0).contains("$5.00")
  // assetPage.offerValues().eq(1).contains("$0.08")
  // assetPage.offerValues().eq(2).contains("$4.93")

  assetPage.tradeValue().contains("$5.00")
  assetPage.fees().contains("$0.08")
  assetPage.totalAmount().contains("$4.93")
  // assetPage.balance().contains('$6,867.98')
  assetPage.balance().should('not.be.empty')
  // assetPage.expiry().contains('Expiry')
  assetPage.expiryDate().should('be.visible')
  
    // assetPage.tradeValue().contains("$5.00")
    //     assetPage.fees().contains("$0.08")
    //     assetPage.totalAmount().contains("$4.93")
    //     // assetPage.balance().contains('$6,864.95')
    //     assetPage.balance().should('not.be.empty')
    //     assetPage.expiry().contains('Expiry')
    //     assetPage.expiryDate().should('be.visible')
        // assetPage.expiryDate()
        //   .invoke('val')
        //   .then(text => {
        //     expect(text).to.equal(helperObj.formatThedate())
        //   })
      
          assetPage.placeSellOffer().click({force:true})
          cy.wait(3000)
          // assetPage.confirmSell().should('be.visible')
          assetPage.makeOffer().click({ force: true })
})

  Then(/^Validate that Buy offer with (.*) and (.*) appears in the table under Sell$/, (Price,Units) => {
      helperObj.buyOfferShownUnderSell(Price,Units,helperObj.formatThedate())
      cy.wait(10000)
  })

  Then(/^Validate that Sell offer with (.*) and (.*) appears in the table under Buy$/, (Price,Units) => {
    helperObj.sellOfferShownUnderBuy(Price,Units,helperObj.formatThedate())
})


Then(/^Click Cancel to cancel the Buy offer with (.*) and (.*)$/, (price,units) => {
	helperObj.cancelBuyOffer(price,units)
});


Then(/^Click Cancel to cancel the Sell offer with (.*) and (.*)$/, (price,units) => {
	helperObj.cancelBuyOffer(price,units)
});

Then(/^Validate that user is able to take the buy offer with price (.*)$/, (price,units) => {
  cy.wait(1000)
  assetPage.investNow().click({ force: true })
	helperObj.sellUnits(price,units)
});


Then(/^Validate that user is able to take the sell offer with price (.*)$/, (price,units) => {
  cy.wait(1000)
  assetPage.investNow().click({ force: true })
	helperObj.buyUnits(price,units)
});




