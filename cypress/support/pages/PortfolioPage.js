



class PortfolioPage {

    evidentLogo(){
      return cy.dataCy('evident-logo-link')
    }

    portfolioHeader(){
        return cy.dataCy('header-portfolio-link')
    }

    balanceHeader(){
      return cy.get('div.text-body-title.text-light-text').contains('Balance')
    }

    assetBalance(){
      return cy.xpath("//div[@class='flex items-center justify-between q-mb-sm']/div[contains(.,'Asset Balance')]")
    }

    assetBalanceVal(){
      return cy.get(':nth-child(1) > .q-mb-sm > .text-body-data')
    }

    currency(){
      return cy.xpath("//div[@class='text-paragraph-title text-light-text'][normalize-space()='Currency']")
    }

    currencyBal(){
      return cy.xpath("//div[@class='row justify-between q-col-gutter-sm']/div[2]//div[2]/div[contains(.,'$')]")
    }

    account_bal_wallet(){
      return cy.xpath("//i[normalize-space()='account_balance_wallet']")
    }

    portfolioText(){
      return cy.xpath("//div[@class='text-paragraph-title text-light-text'][normalize-space()='Portfolio']")
    }

    PortfolioBal(){
      return cy.xpath("//div[@class='flex items-center justify-between q-mb-sm']/div[contains(.,'$')]")
    }

    return(){
      return cy.xpath("//div[normalize-space()='Return']")
    }

    returnBal(){
      return cy.xpath("//div[@class='text-paragraph text-negative']")
    }
    
    investedValText(){
      return cy.xpath("//div[normalize-space()='Invested Value']")
    }

    investedVal(){       
      return cy.xpath('//*[@id="q-app"]/div[1]/div/main/div[1]/div/div[2]/div[1]/div[2]/div[2]')
    }

    fundUSDWallet(){
      return cy.xpath("//div[contains(text(),'Fund USD wallet')]")
    }

    transferFundToEvWallet(){
      return cy.xpath("//div[@class='text-paragraph q-mb-md']")
    }
    closeWindow(){
      return cy.xpath("//i[@class='q-icon mdi mdi-close']")
    }

    assetsTab(){
      return cy.xpath("//div[contains(text(),'Assets')]")
    }
    kybAsset(){
      return cy.xpath("//div[@class='text-paragraph-data text-main-text'][normalize-space()='KYB 005 Asset']")
    }

    cypressUIAsset(){
      return cy.xpath("//div[@class='text-paragraph-data text-main-text'][normalize-space()='CypressUIAutomationAsset']")
    }

    getTableColumnName(index) {
      return cy.get(`tr th:nth-child(${index})`)
    }

    tradeNowButtonUnderAssetsTable(){
      return cy.xpath("//a//i[@role='img'][normalize-space()='swap_vert']")
    }

    assetNameHeader(){
      // return cy.get('[data-cy="tarde-details-header-asset-name"] > span')
      return cy.xpath("//th[normalize-space()='Asset']")
    }

    backButton(){
      return cy.get('.justify-between > .no-wrap > .q-icon')
    }

    currencyTab(){
      return cy.xpath("//div[@class='q-tab__label'][normalize-space()='Currency']")
    }

    withdrawFund(){
      return cy.get(':nth-child(1) > :nth-child(4) > .q-btn > .q-btn__content > .q-icon')
      // return cy.xpath("//button[@class='q-btn q-btn-item non-selectable no-outline q-btn--unelevated q-btn--rectangle bg-background text-negative q-btn--actionable q-focusable q-hoverable icon-btn q-btn--active']//i[@role='img'][normalize-space()='account_balance_wallet']")
    }

    addFund(){
      return cy.get(':nth-child(5) > [data-cy="currency-manage-USDE-btn"] > .q-btn__content > .q-icon')
      
      // return cy.xpath("//button[@class='q-btn q-btn-item non-selectable no-outline q-btn--unelevated q-btn--rectangle bg-background text-primary q-btn--actionable q-focusable q-hoverable icon-btn q-btn--active']//i[@role='img'][normalize-space()='account_balance_wallet']")
    }

    withDrawFromUSDText(){
      return cy.xpath("//div[@class='text-body-title' and contains(.,'Withdraw from USD wallet')]")
    }

    savedPaymentsMethodText(){
      return cy.get('.payments > .text-body-title.text-light-text')
    }

    addBankAcct(){
      return cy.get('[data-cy="payments-options-add-bank-account-btn"]')
    }

    bankAcctFormData(name){
      return cy.xpath("//input[@name='"+name+"']")
    }

    currenctCheckboxes(currency){
      return cy.xpath("//div[@class='q-checkbox__label q-anchor--skip' and contains(.,'"+currency+"')]")
    }

    saveBankAcct(){
      return cy.xpath("//span[@class='block' and contains(.,'Save')]")
  }

  deleteBankAcct(){
    return cy.xpath('//*[@id="q-app"]//table/tbody/tr[3]/td[3]/span/button/span/i')
  }

  OkButton(){
    return cy.xpath("//span[@class='block' and contains(.,'OK')]")
  }
  
  nextButton(){
    return cy.xpath("//span[@class='block' and contains(.,'Next')]")
  }
  
  addCashAmt(){
    return cy.xpath("//input[@name='addcashAmount']")
  }

  withdrawCashAmt(){
    return cy.xpath("//input[@name='withdrawcashAmount']")

  }

  proceedToTransfer(){
    return cy.xpath("//span[@class='block' and contains(.,'Proceed to transfer')]")
  }
  proceedToWithdraw(){
  return cy.xpath("//span[@class='block' and contains(.,'Proceed to withdraw')]")
  }
  
  transferExactAmtText(){
    return cy.xpath("//div[@class='text-body-title' and contains(.,'Transfer exact amount and confirm')]")
  }

  withdrawAmtText(){
    return cy.xpath("//div[@class='text-body-title' and contains(.,'Confirm Withdrawal ')]")
  }
  confirmTransfer(){
    return cy.xpath("//span[@class='block' and contains(.,'Confirm Transfer')]")
  }
  withdrawNowButton(){
    return cy.xpath("//span[@class='block' and contains(.,'Withdraw now')]")
  }

  processingBankTransferText(){
    return cy.xpath("//div[@class='text-h2 text-uppercase text-secondary-dark' and contains(.,'Processing bank transfer')]")
  }

  processingBankWithdrawalText(){
    return cy.xpath("//div[@class='text-h2 text-uppercase text-secondary-dark' and contains(.,'Processing Bank withdrawal')]")
  }
  


  doneMoneyTransfer(){
    return cy.xpath("//span[@class='block' and contains(.,'Done')]")
  }

  serviceRequestsTab(){
    return cy.xpath("//div[@class='q-tab__label' and contains(.,'Service requests')]")
  }

  adminConfirm(){
    return cy.xpath("//span[@class='block' and contains(.,'Confirm')]")
  }

  adminReject(){
    return cy.xpath("//span[@class='block' and contains(.,'Reject')]")
  }

  amtNotLessThan100(){
    return cy.xpath("//div[@role='alert']")
  }

  transactionTab(){
    return cy.xpath("//div[@class='q-tab__label'][normalize-space()='Transactions']")
  }
  clearAll(){
    return cy.xpath("//span[contains(text(),'Clear all')]")
  }
  transactionsChecks(type){
    return cy.xpath("//div[@class='q-checkbox__label q-anchor--skip'][normalize-space()='"+type+"']")
  }

  noTradeToShow(){
    return cy.xpath("//div[@class='q-table__bottom row items-center q-table__bottom--nodata' and contains(.,'No trade activity to show.')]")
  }
  DateRangeCalendarIcon(){
    return cy.xpath("//i[normalize-space()='event']")
  }

  watchListTab(){
    return cy.xpath("//div[@class='q-tab__label'][normalize-space()='Watchlist']")
  }

  watchlist(){
    return cy.xpath("//i[normalize-space()='favorite']")
  }

  favourite(){
    return cy.xpath("//i[normalize-space()='favorite_border']")
  }
  noAssetsAddedToWatchlist(){
    return cy.xpath("//div[@class='q-table__bottom row items-center q-table__bottom--nodata']")
  }

  assetNameInWatchlistTab(){
    return cy.dataCy('portfolio-watchlist-assetname')
  }

  inviteFriends(){
    return cy.xpath("//div[@class='text-primary text-h3 q-mr-sm']")
  }

  firstName(){
    return cy.xpath("//input[@name='firstName']")
  }

  inviteFriendEmail(){
    return cy.xpath("//input[@name='email']")
  }
  sendInvite(){
    return cy.get('[data-cy="portfolio-invite-submit-btn"] > .q-btn__content')
  }

  checkCircleNotification(){
    return cy.xpath("//i[normalize-space()='check_circle']")
  }

 }
 export default PortfolioPage