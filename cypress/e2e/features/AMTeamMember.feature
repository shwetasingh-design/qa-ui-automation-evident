Feature: Test the permissions of team memebers for an organization

 Featuere to test Team Members roles and accesses



    # @smoke
    # Scenario1
    Scenario Outline: Test that Corporate user can assign Asset Manager role to a User
        Given I navigate to Investor Portal to login as an Investor
        When User signs in with correct username <username> and correct password <password>
        Then A verified Corporate user can navigate to team member tab an asset <teamMemberUrl>
        Then Click edit role for the user <teamMemberName>
        Then Provide required access <AM> to the Team member <level>
        Then Click save button

        Examples:
            | username         | password   | teamMemberUrl     | teamMemberName     | AM     | Role     | teamMemberPassword | level |
            | kyb001@kyb.co.in | Evident@01 | corporate/members | kyb001ao@kyb.co.in | role-4 | Investor | 12345678           | 2     |


    # @smoke
    # Scenario2
    Scenario Outline: Test that Asset Maanger role user cannot access Team members tab
        Given I navigate to Investor Portal to login as an Investor
        When User signs in with correct username <teamMemberName> and correct password <teamMemberPassword>
        Then Validate that user as <Role> is not able to access Team members tab <teamMemberUrl>


        Examples:
            | teamMemberUrl     | teamMemberName     | Role          | teamMemberPassword |
            | corporate/members | kyb001ao@kyb.co.in | Asset Manager | 12345678           |


    # @smoke
    # Scenario3
    Scenario Outline: Test that Asset Manager can update an asset
        Given I navigate to Owner Portal to login as an AssetOwner
        When Owner signs in with username <username> and password <password> in owner portal
        Then Asset Manager user clicks an asset <assetUrl> to update



        Examples:
            | username           | password | assetname     | assetUrl               |
            | kyb001ao@kyb.co.in | 12345678 | KYB 005 Asset | asset/update/54/basics |


    # @smoke
    # Scenario4
    Scenario Outline: Test that Corporate user can remove AM role to a User
        Given I navigate to Investor Portal to login as an Investor
        When User signs in with correct username <username> and correct password <password>
        Then A verified Corporate user can navigate to team member tab an asset <teamMemberUrl>
        Then Click edit role for the user <teamMemberName>
        Then Remove  access as <AM> to the Team member <level>
        Then Click save button

        Examples:
            | username         | password   | teamMemberUrl     | teamMemberName     | AM     | level | Role     | teamMemberPassword |
            | kyb001@kyb.co.in | Evident@01 | corporate/members | kyb001ao@kyb.co.in | role-4 | 2     | Investor | 12345678           |


# # @smoke
# # Scenario5
# Scenario Outline: Test that if Asset Manager role is not provided to the user then user cannot add or upadte an asset
#     Given I navigate to Owner Portal to login as an AssetOwner
#     When Owner signs in with username <username> and password <password> in owner portal
#     Then Asset Manager user clicks an asset <assetUrl> to update
#     Then Validate that user as <Role> is not able to add or update the asset <assetUrl>


#     Examples:
#      | username           | Role          | password | assetUrl               |
#      | kyb001ao@kyb.co.in | Asset Manager | 12345678 | asset/update/54/basics |

