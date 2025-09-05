@portfolio @ui @smoke
Feature: Validate Portfolio page UI
  As an investor
  I want to view my portfolio overview
  So that I can see charts, sections, and currency actions

  # Verifies the main UI elements on the Portfolio screen
  Scenario Outline: Portfolio overview UI is displayed after sign in
    Given I am on the Evident sign in page
    When I enter email "<email>"
    And I enter password "<password>"
    And I click the "Sign in" button
    Then the login outcome should be "market"
    When I click the left nav item "Portfolio"
    Then I should see the left nav item "Portfolio" selected
    And the left nav should exactly be (in order):
      | Market                |
      | Portfolio             |
      | Orders & Transactions |

    # Header / selectors / tabs
    And I should see the currency selector label "Portfolio display currency:"
    And the currency selector value should be "<currency>"
    And I should see the tab "Value"
    And I should see the tab "Time-weighted returns"

    # Chart & legend + timeframe toggles
    And I should see the performance chart
    And I should see the timeframe toggle "Monthly"
    And I should see the timeframe toggle "Yearly"
    And I should see the legend item "TOTAL"
    And I should see the legend item "ASSETS"
    And I should see the legend item "COMMITMENTS"
    And I should see the legend item "CURRENCIES"

    # Sections on the page
    And I should see the section header "Portfolio"
    And I should see the section header "Assets"
    And I should see the section header "Commitments"
    And I should see the section header "Subscription & Redemption"
    And I should see the section header "Currencies"

    # Currency actions & rows
    And I should see the button "Deposit"
    And I should see the button "Withdraw"
    And I should see the button "Swap"
    And I should see the currency row "USD"
    And I should see the currency row "HKD"

    Examples:
      | email                 | password      | currency |
      | Rohit@indinves.com    | Evident@2025  | USD      |
