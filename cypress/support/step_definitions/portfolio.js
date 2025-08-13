import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

require("cypress-plugin-tab");

import PortfolioPage from "../pages/PortfolioPage";
const portfolioPage = new PortfolioPage();

Then(
  /^Investor clicks Portfolio header link to navigate to Portfolio Page$/,
  () => {
    portfolioPage.portfolioHeader().should("be.visible").click({ force: true });
    portfolioPage.balanceHeader().should("be.visible");
  }
);

Then(
  /^Validate Asset Balance and its value show up on the UI on Portfolio Page$/,
  () => {
    cy.wait(8000);
    portfolioPage.assetBalance().should("be.visible");
    portfolioPage.assetBalanceVal().contains("$").should("be.visible");
  }
);

Then(
  /^Validate Asset Balance Currency Portfolio Return Invested Value$/,
  () => {
    portfolioPage.currency().should("be.visible");
    portfolioPage.currencyBal().should("be.visible");
    portfolioPage.account_bal_wallet().should("be.visible");
    portfolioPage.portfolioText().should("be.visible");
    portfolioPage.PortfolioBal().should("be.visible");
    portfolioPage.return().should("be.visible");
    portfolioPage.returnBal().should("be.visible");
    portfolioPage.investedValText().should("be.visible");
    portfolioPage.investedVal().should("be.visible");
  }
);

Then(
  /^Validate that Fund Wallet page is shown on clicking wallet icon under Currency$/,
  () => {
    portfolioPage.account_bal_wallet().click({ force: true });
    portfolioPage.fundUSDWallet().should("be.visible");
    portfolioPage
      .transferFundToEvWallet()
      .contains("You will transfer funds to EVIDENT wallet")
      .should("be.visible");
    portfolioPage.closeWindow().click({ force: true });
  }
);

Then(/^Validate that Assets show up under Assets tab$/, () => {
  cy.wait(3000);
  portfolioPage.assetsTab().click();
  portfolioPage.kybAsset().should("be.visible");
  portfolioPage.cypressUIAsset().should("be.visible");
});

Then(/^Validate the columns appear under Assets Tab$/, () => {
  portfolioPage.getTableColumnName(1).contains("Asset");
  portfolioPage.getTableColumnName(2).contains("Balance");
  portfolioPage.getTableColumnName(3).contains("Price (per unit)");
  portfolioPage.getTableColumnName(4).contains("Allocation");
  portfolioPage.getTableColumnName(5).contains("Invest now");
});

Then(
  /^Click Trade Now buton from under Trade Now column for as (.*)$/,
  (assetName) => {
    cy.contains("td", assetName) // gives you the cell
      .parent() // gives you the row
      .within(($tr) => {
        // filters just that row
        portfolioPage
          .tradeNowButtonUnderAssetsTable().eq(0).click({force:true})
          // .click({ multiple: true }); //tradeNowbutton
      });
    cy.wait(6000);
    // portfolioPage.assetNameHeader().should("be.visible");
    // portfolioPage.backButton().click({multiple:true})
    portfolioPage.backButton().click();
  }
);

Then(/^Validate Currency tab$/, () => {
  portfolioPage.currencyTab().click({ force: true });
  cy.wait(5000);
  portfolioPage.getTableColumnName(1).contains("Currency");
  portfolioPage.getTableColumnName(2).contains("Wallet Address");
  portfolioPage.getTableColumnName(3).contains("Balance");
  portfolioPage.getTableColumnName(4).contains("Withdraw");
  portfolioPage.getTableColumnName(5).contains("Add Fund");
});

Then(
  /^Validate the column value as (.*) under Currency Tab and click withdraw fund$/,
  (USD) => {
    portfolioPage.withdrawFund().scrollIntoView().should("be.visible").click(); //withdrawFundIcon

    cy.wait(3000);
    portfolioPage.withDrawFromUSDText().should("be.visible");
    // portfolioPage.closeWindow().click()
  }
);

Then(
  /^Validate the column value as (.*) under Currency Tab and click add fund$/,
  (USD) => {
    portfolioPage.addFund().click(); //addFund
    cy.wait(3000);
    portfolioPage.fundUSDWallet().should("be.visible");
    // portfolioPage.closeWindow().click()
  }
);

Then(/^Validate the saved Payment methods$/, () => {
  portfolioPage.savedPaymentsMethodText().should("be.visible");
  portfolioPage.getTableColumnName(1).contains("Mode of payment");
  portfolioPage.getTableColumnName(2).contains("Currency");
  portfolioPage.getTableColumnName(3).contains("Remove");
});

Then(
  /^Click to add bank accounts and validate that bank account is added$/,
  () => {
    portfolioPage.addBankAcct().click({ force: true });
    portfolioPage.bankAcctFormData("holder-name").type("Shweta");
    portfolioPage.bankAcctFormData("account-number").type(42424424242442);
    portfolioPage.bankAcctFormData("iban").type("BFTHHH8989");
    portfolioPage.bankAcctFormData("bank-name").type("HDFC Bank");
    portfolioPage.bankAcctFormData("location").type("Hyderabad");
  }
);

Then(/^Select the checkboxes for all currencies$/, (datatable) => {
  datatable.hashes().forEach((element) => {
    portfolioPage.currenctCheckboxes(element.Currency).click();
  });
  portfolioPage.saveBankAcct().click({ force: true });
  cy.wait(3000);
});

Then(/^Delete the Bank account$/, () => {
  cy.contains("td", "HDFC Bank") // gives you the cell
    .parent() // gives you the row
    .within(($tr) => {
      // filters just that row
      cy.wait(1000);
      portfolioPage.deleteBankAcct().click({ force: true });
      portfolioPage.OkButton().click({ force: true });
    });
});

Then(/^Validate Add fund using Bank Transfer$/, () => {
  portfolioPage.nextButton().click({ force: true });
  portfolioPage.addCashAmt().clear().type(101, { force: true }).focus();
  portfolioPage.proceedToTransfer().click({ force: true });
  portfolioPage.transferExactAmtText().should("be.visible");
  portfolioPage.confirmTransfer().click({ force: true });
  // cy.wait(4000)
  // portfolioPage.processingBankTransferText().should("be.visible");
  portfolioPage.doneMoneyTransfer().click({ force: true });
  cy.wait(3000);
});

Then(/^Validate Withdraw fund using Bank Withdrawal$/, () => {
  portfolioPage.nextButton().click({ force: true });
  portfolioPage.withdrawCashAmt().clear().type(1, { force: true }).focus();
  portfolioPage
    .amtNotLessThan100()
    .contains("Amount USD shouldn't be less than 100");
  portfolioPage.withdrawCashAmt().clear().type(100, { force: true }).focus();
  cy.wait(1000);
  portfolioPage.proceedToWithdraw().click({ force: true });
  cy.wait(5000);
  // portfolioPage.withdrawAmtText().should("be.visible");
  portfolioPage.withdrawNowButton().click({ force: true });
  cy.wait(10000);
  // portfolioPage.processingBankWithdrawalText().should('be.visible')
  // cy.wait(3000)
  portfolioPage.doneMoneyTransfer().click({ force: true });
  cy.wait(3000);
});

Then(/^Click Transaction Tab$/, () => {
  portfolioPage.transactionTab().click({ force: true });
  cy.wait(2000);
  portfolioPage.clearAll().should("be.visible");
});

Then(/^Remove the below filters$/, (datatable) => {
  datatable.hashes().forEach((element) => {
    portfolioPage.transactionsChecks(element.filters).click();
   
  });
  portfolioPage.noTradeToShow().should("be.visible");
});

Then(/^Apply the below filters$/, (datatable) => {
  datatable.hashes().forEach((element) => {
    portfolioPage.transactionsChecks(element.filters).click();
    cy.get("td") // finds the row
      .contains(element.type); //matches to transaction type
      portfolioPage.transactionsChecks(element.filters).click();
  });
});


Then(/^Validate that Date filter should be present$/, () => {
portfolioPage.DateRangeCalendarIcon().should("be.visible");
});


Then(/^Click add to watchlist toggle on$/, () => {
	portfolioPage.watchlist().click({force:true})
});


Then(/^Click Watchlist Tab$/, () => {
	portfolioPage.watchListTab().click({ force: true });
  cy.wait(1000)
});


Then(/^Validate that (.*) shows up under Watchlist tab$/, (assetName) => {

  portfolioPage.assetNameInWatchlistTab().contains(assetName)
  cy.contains("td", assetName) // gives you the cell
  .parent() // gives you the row
  .within(($tr) => {
    // filters just that row
    portfolioPage.favourite().should('be.visible')
    portfolioPage.favourite().click({ force: true });
  });
  portfolioPage.noAssetsAddedToWatchlist().contains('No assets added to your watchlist')
  
});



Then(/^Validate that Invite freind section shows$/, () => {
portfolioPage.inviteFriends().contains(' Invite friends ')
});


Then(/^Send Invite requests to (.*)$/, (email) => {
	portfolioPage.firstName().type('Shweta',{force:true})
  portfolioPage.inviteFriendEmail().type(email,{force:true})
  portfolioPage.sendInvite().click({force:true})
  portfolioPage.checkCircleNotification().should('be.visible')
});




