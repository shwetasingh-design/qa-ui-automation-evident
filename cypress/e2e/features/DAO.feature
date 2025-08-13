
Feature: Test end to end DAO voting flow


  Background:
    Given I navigate to Owner Portal to login as an AssetOwner


  @smoke
  # Scenario1
  Scenario Outline: Test that Owner can create a Poll in AO portal
  
    Given I navigate to Owner Portal to login as an AssetOwner
    When Owner signs in with username <username> and password <password> in owner portal
    Then Owner user clicks an asset <assetUrl> to edit and add Poll
    Then Owner enters details for Poll
    Then User clicks Save As draft button
    Then User enters Question1 and description1
    Then User enters options for question1 and clicks save button
    Then User clicks add question button
    Then User enters Question2 and description2
    Then User enters options for question2 and clicks save button
    Then User publishes the poll


    Examples:
      | username               | password   | assetname                 | assetUrl               |
      | kyb004@evident.capital | Evident@01 | CypressUIAutomationAsset  | asset/update/72/basics |
    #   # | hemant@evident.capital | Evident@01 | Operating Asset | asset/update/25/basics |
      # | hemant@evident.capital | Evident@01 | TestAsset | asset/update/5/basics |

  # | kyb004@evident.capital | Evident@01  | CypressUIAutomationAsset  | asset/update/72/basics |



  @smoke
  # Scenario2
  Scenario Outline: Validate that another poll with same calendar date cannot be published
    Given I navigate to Owner Portal to login as an AssetOwner
    When Owner signs in with username <username> and password <password> in owner portal
    Then Owner user clicks an asset <assetUrl> to edit and add Poll
    Then Owner enters details for Poll
    Then User clicks Save As draft button
    Then User enters Question1 and description1
    Then User enters options for question1 and clicks save button
    Then User clicks add question button
    Then User enters Question2 and description2
    Then User enters options for question2 and clicks save button
    Then User publishes duplicate poll
    Then User gets notification message that poll cannot be published


    Examples:
      | username                | password   | assetname                 | assetUrl               |
      | kyb004@evident.capital | Evident@01  | CypressUIAutomationAsset  | asset/update/72/basics |
        # | hemant@evident.capital | Evident@01 | Operating Asset | asset/update/24/basics |
      # | hemant@evident.capital | Evident@01 | Operating Asset | asset/update/25/basics |
      # | hemant@evident.capital | Evident@01 | TestAsset | asset/update/5/basics |





  @smoke
  # Scenario3
  Scenario Outline: Validate that Investor having share in the aseet can view the published poll
    Given I navigate to Investor Portal to login as an Investor
    When User signs in with correct username <username> and correct password <password>
    Then Investor user clicks an asset <assetUrl> to trade
    Then Investor sees the Published Poll
    Then Investor clicks view poll to get the poll details



    Examples:
      | username                    | password   | assetname       | assetUrl               |
      | shweta@evident.capital | Shweta@123 | CypressUIAutomationAsset | /asset/72/pitch |
      # | kyc001@evident.capital | Evident@01 | Operating Asset | asset/update/72/basics |
      # # | testIndi001@evident.capital | Evident@01 | Operating Asset | asset/update/25/basics |
      # # | hemant@evident.capital | Evident@01 | Operating Asset | asset/update/25/basics |

      # | shweta@evident.capital | Shweta@123 | CypressUIAutomationAsset | /asset/25/pitch |

