
Feature: Test The Campaign Page functionality

  Feature Test the Campaign Page functionality

  Background:
    Given I navigate to Investor Portal to login as an Investor


  # @smoke
  # Scenario1
  Scenario Outline: Validate the portfolio page along with adding a bank account
    # When User signs in with correct username <username> and correct password <password>
    # Then User clicks Owner Account
    # Then Click Create Asset button
    # Then Select commitment radio button
    # Then Enter the values of the asset form
    # Then Validate that asset is created and user is brought to dashboard
    # Then Log out of the investor portal
    When User signs in with correct username <adminUsername> and correct password <password>
    Then User clicks Owner Account
    Then Go to dashboard of the created asset
    Then Click Launch Campaign
    Then fill the details in Launch Campaign form

    # Then Validate that Fund Wallet page is shown on clicking wallet icon under Currency
    # Then Validate that Assets show up under Assets tab
    # Then Validate the columns appear under Assets Tab
    # Then Click Trade Now buton from under Trade Now column for as <assetName>
    # Then Validate Currency tab
    # Then Validate the saved Payment methods
    # Then Click to add bank accounts and validate that bank account is added
    # Then Select the checkboxes for all currencies
    #   | Currency                |
    #   | US Dollars (US$)        |
    #   | Hong Kong Dollars (HK$) |
    #   | Euro (€UR)              |
    #   | Chinese Yuan (CN¥)      |
    
    # Then Delete the Bank account

    Examples:
      | username               | password   | assetName     | USD |adminUsername         |
      | shweta@evident.capital | Evident@01 | KYB 005 Asset | USD |hemant@evident.capital|


  # # @smoke
  # # Scenario2
  # Scenario Outline: Validate the portfolio page along with Add Fund and approve add money request
  #   When User signs in with correct username <username> and correct password <password>
  #   Then Investor clicks Portfolio header link to navigate to Portfolio Page
  #   Then Validate Currency tab
  #   Then Validate the column value as <USD> under Currency Tab and click add fund
  #   Then Validate Add fund using Bank Transfer
  #   Then Log out of the investor portal
  #   When User signs in with correct username <adminUsername> and correct password <password>
  #   Then User clicks Owner Account
  #   Then User clicks Service Requests tab to view any request
  #   Then Approve <AddMoney> request which is in <Open> state
  #  Then Validate that for <AddMoney> request <Approved> status shows

  #   Examples:
  #     | username               | password   | assetName     | USD |  adminUsername        | AddMoney | Open |Approved|
  #     | shweta@evident.capital | Evident@01 | KYB 005 Asset | USD | hemant@evident.capital| AddMoney | Open |Approved|