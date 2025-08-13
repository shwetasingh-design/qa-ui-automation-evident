
Feature: Test The Portfolio Page functionality

  Feature Test The Portfolio Page functionality

  Background:
    Given I navigate to Investor Portal to login as an Investor


  # @smoke
  # Scenario1
  Scenario Outline: Validate the portfolio page along with adding a bank account
    When User signs in with correct username <username> and correct password <password>
    Then Investor clicks Portfolio header link to navigate to Portfolio Page
    Then Validate Asset Balance and its value show up on the UI on Portfolio Page
    Then Validate Asset Balance Currency Portfolio Return Invested Value
    Then Validate that Fund Wallet page is shown on clicking wallet icon under Currency
    Then Validate that Assets show up under Assets tab
    Then Validate the columns appear under Assets Tab
    Then Click Trade Now buton from under Trade Now column for as <assetName>
    Then Validate Currency tab
    Then Validate the saved Payment methods
    Then Click to add bank accounts and validate that bank account is added
    Then Select the checkboxes for all currencies
      | Currency                |
      | US Dollars (US$)        |
      | Hong Kong Dollars (HK$) |
      | Euro (€UR)              |
      | Chinese Yuan (CN¥)      |
    
    Then Delete the Bank account

    Examples:
      | username               | password   | assetName     | USD |
      | shweta@evident.capital | Evident@01 | KYB 005 Asset | USD |


  # @smoke
  # Scenario2
  Scenario Outline: Validate the portfolio page along with Add Fund and approve add money request
    When User signs in with correct username <username> and correct password <password>
    Then Investor clicks Portfolio header link to navigate to Portfolio Page
    Then Validate Currency tab
    Then Validate the column value as <USD> under Currency Tab and click add fund
    Then Validate Add fund using Bank Transfer
    Then Log out of the investor portal
    When User signs in with correct username <adminUsername> and correct password <password>
    Then User clicks Owner Account
    Then User clicks Service Requests tab to view any request
    Then Approve <AddMoney> request which is in <Open> state
   Then Validate that for <AddMoney> request <Approved> status shows

    Examples:
      | username               | password   | assetName     | USD |  adminUsername        | AddMoney | Open |Approved|
      | shweta@evident.capital | Evident@01 | KYB 005 Asset | USD | hemant@evident.capital| AddMoney | Open |Approved|


   # @smoke
  # Scenario3
  Scenario Outline: Validate the portfolio page along with Add Fund and reject add money request 
    When User signs in with correct username <username> and correct password <password>
    Then Investor clicks Portfolio header link to navigate to Portfolio Page
    Then Validate Currency tab
    Then Validate the column value as <USD> under Currency Tab and click add fund
    Then Validate Add fund using Bank Transfer
    # Then Log out of the investor portal
    When User signs in with correct username <adminUsername> and correct password <password>
    Then User clicks Owner Account
    Then User clicks Service Requests tab to view any request

    Then Reject <AddMoney> request which is in <Open> state
    Then Validate that for <AddMoney> request <Rejected> status shows

    Examples:
      | username               | password   | assetName     | USD |  adminUsername        | AddMoney | Open |Rejected|
      | shweta@evident.capital | Evident@01 | KYB 005 Asset | USD | hemant@evident.capital| AddMoney | Open |Rejected|


# @smoke
  # Scenario4
  Scenario Outline: Validate the portfolio page along with Approve withdraw money request
    When User signs in with correct username <username> and correct password <password>
    Then Investor clicks Portfolio header link to navigate to Portfolio Page
    Then Validate Currency tab
    Then Validate the column value as <USD> under Currency Tab and click withdraw fund
    Then Validate Withdraw fund using Bank Withdrawal
    When User signs in with correct username <adminUsername> and correct password <password>
    Then User clicks Owner Account
    Then User clicks Service Requests tab to view any request

    Then Approve <WithdrawMoney> request which is in <Open> state
    Then Validate that for <WithdrawMoney> request <Approved> status shows

    Examples:
      | username               | password   |  adminUsername         | Open | WithdrawMoney |Approved|
      | shweta@evident.capital | Evident@01 |  hemant@evident.capital| Open | WithdrawMoney |Approved|


  # @smoke
  # Scenario5
  Scenario Outline: Validate the portfolio page along with Reject withdraw money request
    When User signs in with correct username <username> and correct password <password>
    Then Investor clicks Portfolio header link to navigate to Portfolio Page
    Then Validate Currency tab
    Then Validate the column value as <USD> under Currency Tab and click withdraw fund
    Then Validate Withdraw fund using Bank Withdrawal
    When User signs in with correct username <adminUsername> and correct password <password>
    Then User clicks Owner Account
    Then User clicks Service Requests tab to view any request

    Then Reject <WithdrawMoney> request which is in <Open> state
    Then Validate that for <WithdrawMoney> request <Rejected> status shows

    Examples:
      | username               | password   | adminUsername         | Open | WithdrawMoney | Rejected|
      | shweta@evident.capital | Evident@01 | hemant@evident.capital| Open | WithdrawMoney | Rejected|

# @smoke
  # Scenario6
  Scenario Outline: Validate the Transaction tab and the filters on the tab
    When User signs in with correct username <username> and correct password <password>
    Then Investor clicks Portfolio header link to navigate to Portfolio Page
    Then Click Transaction Tab
    Then Remove the below filters
    |filters   |
    |Buy       | 
    |Sell      |
    |Funding   | 
    |Withdrawal|

   Then Apply the below filters
    |filters   |type      |
    |Buy       | Buy      |
    |Sell      | Sell     |
    |Funding   | Funding  |
    |Withdrawal|Withdrawal|

       Examples:
      | username               | password   |
      | shweta@evident.capital | Evident@01 |


# @smoke
  # Scenario7
  Scenario Outline: Validate the Watchlist tab and watchlist asset display
    When User signs in with correct username <username> and correct password <password>
    Then Investor user clicks an asset <assetUrl> to trade
    Then Validate that AssetName <assetname> shows
    Then Click add to watchlist toggle on
    Then Investor clicks Portfolio header link to navigate to Portfolio Page
    Then Click Watchlist Tab
    Then Validate that <assetname> shows up under Watchlist tab


    Examples:
      | username               | password   | assetname      | assetUrl       |
      | shweta@evident.capital | Evident@01 | KYB 005 Asset  | asset/24/pitch |

 # @smoke
  # Scenario8
  Scenario Outline: Validate Invite Freind request is sent
    When User signs in with correct username <username> and correct password <password>
    Then Investor clicks Portfolio header link to navigate to Portfolio Page
    Then Click Watchlist Tab
    Then Validate that Invite freind section shows
    Then Send Invite requests to <email>


    Examples:
      | username               | password   | assetname      | assetUrl       |email        |
      | shweta@evident.capital | Evident@01 | KYB 005 Asset  | asset/24/pitch |abc@gmail.com|