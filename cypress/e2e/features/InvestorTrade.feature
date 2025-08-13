
Feature: Test end to end Trading flow

    Feature to test that user is able to place Buy and Sell offer.The offers should appear in the order-book

    Background:
       Given I navigate to Investor Portal to login as an Investor

    
    # @smoke
    # Scenario1
    Scenario Outline: Test that Investor can place a BUY offer and find it under Sell tab in the order book
        When User signs in with correct username <username> and correct password <password>
        Then Investor user clicks an asset <assetUrl> to trade
        Then Validate that AssetName <assetname> shows
        Then User clicks place your order button and places a Buy offer
        Then Validate that Buy offer with <Price> and <Units> appears in the table under Sell

        
        Examples:
          | username               | password    | assetname      | assetUrl       | Price | Units |
          | kyb004@evident.capital | Evident@01  | KYB 005 Asset  | asset/24/pitch | $1.00 | 1.000 |


    # @smoke
    # Scenario2
    Scenario Outline: Test that Investor can take a BUY offer
        When User signs in with correct username <username> and correct password <password>
        Then Investor user clicks an asset <assetUrl> to trade
        Then Validate that AssetName <assetname> shows
        Then Validate that Buy offer with <Price> and <Units> appears in the table under Sell
        Then Validate that user is able to take the buy offer with price <Price>
        
        Examples:
          | username               | password    | assetname      | assetUrl       | Price | Units |
          | kyc001@evident.capital | Evident@01  | KYB 005 Asset  | asset/24/pitch | $1.00 | 1.000 |

      

#     @smoke
    # Scenario3
    Scenario Outline: Test that Investor can place a SELL offer and find it under Buy tab in the order book
        When User signs in with correct username <username> and correct password <password>
        Then Investor user clicks an asset <assetUrl> to trade
        Then Validate that AssetName <assetname> shows
        Then User clicks place your order button and places a Sell offer
        
    Examples:
        | username               | password    | assetname      | assetUrl       | Price  | Units |
        | kyb004@evident.capital | Evident@01  | KYB 005 Asset  | asset/24/pitch | $5.00  | 1.000 |
        
# @smoke
#     # Scenario4
    Scenario Outline: Test that Investor can take a SELL offer
        When User signs in with correct username <username> and correct password <password>
        Then Investor user clicks an asset <assetUrl> to trade
        Then Validate that AssetName <assetname> shows
        Then Validate that user is able to take the sell offer with price <Price>
        
    Examples:
        | username               | password    | assetname      | assetUrl       | Price  | Units |
        | kyc001@evident.capital | Evident@01  | KYB 005 Asset  | asset/24/pitch | $5.00  | 1.000 |
        


#  # @smoke
#     # Scenario5
    Scenario Outline: Test that Investor can place a BUY offer and can cancel the offer
        When User signs in with correct username <username> and correct password <password>
        Then Investor user clicks an asset <assetUrl> to trade
        Then Validate that AssetName <assetname> shows
        Then User clicks place your order button and places a Buy offer
        Then Validate that Buy offer with <Price> and <Units> appears in the table under Sell
        Then Click Cancel to cancel the Buy offer with <Price> and <Units>
        
        Examples:
          | username               | password    | assetname      | assetUrl       | Price | Units |
          | kyb004@evident.capital | Evident@01  | KYB 005 Asset  | asset/24/pitch | $1.00 | 1.000 |
