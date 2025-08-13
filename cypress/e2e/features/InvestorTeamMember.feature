Feature: Test the permissions of team memebers for an organization

    Feature to test that user is able to place Buy and Sell offer.The offers should appear in the order-book

    Background:
        Given I navigate to Investor Portal to login as an Investor


    # @smoke
    # Scenario1
    Scenario Outline: Test that Corporate user can navigate to Team member tab and view the columns
        When User signs in with correct username <username> and correct password <password>
        Then As an Investor user see the service requests tab and has read access to the enteries of service request
        Then A verified Corporate user can navigate to team member tab an asset <teamMemberUrl>
        Then Validate the column names
            | ColumnNames        |
            | Name               |
            | Edit role          |
            | Admin              |
            | Team manager       |
            | Fund manager       |
            | Asset manager      |
            | Investor           |
            | Email Verification |
            | Archive            |
         Then Log out of the investor portal


        Examples:
            | username         | password   | teamMemberUrl     |
            | kyb001@kyb.co.in | Evident@01 | corporate/members |


    # @smoke
    # Scenario2
    Scenario Outline: Test that Corporate user can assign Investor role to a User
        When User signs in with correct username <username> and correct password <password>
        Then As an Owner user can see the service requests tab and has all access to the enteries of service request        
        Then A verified Corporate user can navigate to team member tab an asset <teamMemberUrl>
        Then Click edit role for the user <teamMemberName>
        Then Provide required access <Investor> to the Team member <level>
        Then Click save button
          Then Log out of the investor portal




        Examples:
            | username         | password   | teamMemberUrl     | teamMemberName     | Investor | level | Role     | teamMemberPassword |
            | kyb001@kyb.co.in | Evident@01 | corporate/members | kyb001ao@kyb.co.in | role-1   | 1     | Investor | 12345678           |


    # @smoke
    # Scenario3
    Scenario Outline: Test that Investor role user cannot access Team members tab
        When User signs in with correct username <teamMemberName> and correct password <teamMemberPassword>
        Then Validate that user as <Role> is not able to access Team members tab <teamMemberUrl>




        Examples:
            | teamMemberUrl     | teamMemberName     | Investor | AM     | TM     | Admin  | FM     | Role     | teamMemberPassword |
            | corporate/members | kyb001ao@kyb.co.in | role-1   | role-4 | role-2 | role-5 | role-3 | Investor | 12345678           |


    # @smoke
    # Scenario4
    Scenario Outline: Test that Investor can place a BUY offer and find it under Sell tab in the order book
        When User signs in with correct username <teamMemberName> and correct password <password>
        Then Investor user clicks an asset <assetUrl> to trade
        Then Validate that AssetName <assetname> shows
        Then User clicks place your order button and places a Buy offer
        Then Validate that Buy offer with <Price> and <Units> appears in the table under Sell


        Examples:
            | teamMemberName     | password | assetname     | assetUrl       | Price | Units |
            | kyb001ao@kyb.co.in | 12345678 | KYB 005 Asset | asset/24/pitch | $1.00 | 1.000 |


    # @smoke
    # Scenario5
    Scenario Outline: Test that Corporate user can assign Investor role to a User
        When User signs in with correct username <username> and correct password <password>
        Then A verified Corporate user can navigate to team member tab an asset <teamMemberUrl>
        Then Click edit role for the user <teamMemberName>
        Then Remove  access as <Investor> to the Team member <level>
        Then Click save button




        Examples:
            | username         | password   | teamMemberUrl     | teamMemberName     | Investor | level | Role     | teamMemberPassword |
            | kyb001@kyb.co.in | Evident@01 | corporate/members | kyb001ao@kyb.co.in | role-1   | 1     | Investor | 12345678           |
