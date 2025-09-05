@market @tabs @smoke
Feature: Validate Market page tabs and navigation
  As an investor
  I want to see the Market page tabs and navigation
  So that I can search and filter assets after signing in

  # Scenario 1: After login, the Market page shows the search bar + tabs
  # Scenario Outline: Market page header and left nav are visible after sign in
  #   Given I am on the Evident sign in page
  #   When I enter email "<email>"
  #   And I enter password "<password>"
  #   And I click the "Sign in" button
  #   Then the login outcome should be "market"
  #   And I should see the Market search placeholder "Search by asset names..."
  #   And I should see the top tab "Deal status"
  #   And I should see the top tab "Verticals"
  #   And I should see the top tab "More filters"
  #   And I should left navigation having "Portfolio"
  #   And I should left navigation having "Orders & Transactions"

  #   Examples:
  #   | email              | password     |
  #   | rahul1808+@ind.com | Evident@2025 |

# Feature: Asset filtering and details verification

   Scenario Outline: Verify asset details and filters for different assets
    Given I am on the Evident sign in page
    When I enter email "<email>"
    And I enter password "<password>"
    And I click the "Sign in" button
    Then the login outcome should be "market"
    When I search for asset name "<AssetName>"
    And I click Deel Status dropdown
    And I select "<DealStatus>" from "Deal Status"
    And I click Verticals dropdown
    And I select "<Vertical>" from "Verticals"
    And I open the "<Menu>" menu
    Then I should see "<Filter>" filter applied

    | Filter               |
    | Private Equity       |
    | Available for Trading|

    And I should see an asset card for "<AssetName>"

    Examples:
     | email              | password     | AssetName         | DealStatus             | Vertical       | Menu         |
     | rahul1808+@ind.com | Evident@2025 | Glenna Johnson    | Available for Trading  | Private Equity | More filters |
      # | Tata Motors        | Available for Trading  | Private Equity | More filters |

