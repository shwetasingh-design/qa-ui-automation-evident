Feature: Test the permissions of team memebers for an organization

  
  # Featuere to test Team Members roles and accesses
    # @smoke
    # Scenario1
    Scenario Outline: Test that Corporate user can assign Admin role to a User
        Given I navigate to Investor Portal to login as an Investor
        When User signs in with correct username <username> and correct password <password>
        Then A verified Corporate user can navigate to team member tab an asset <teamMemberUrl>
        Then Click edit role for the user <teamMemberName>
        Then Provide required access <Admin> to the Team member <level>
        Then Click save button

        Examples:
            | username         | password   | teamMemberUrl     | teamMemberName     | Admin  | Role  | teamMemberPassword |level|
            | kyb001@kyb.co.in | Evident@01 | corporate/members | kyb001ao@kyb.co.in | role-5 | Admin | 12345678           |4    |


 # @smoke
  # Scenario2
  Scenario Outline: Validate that Admin can approve and reject the tokenization request
    Given I navigate to Investor Portal to login as an Investor
    When User signs in with correct username <username> and correct password <password>
    Then User clicks Owner Account
    Then User clicks Service Requests tab to view any request
    Then Tokenize request type with approved status can be seen by the admin
   

    Examples:
      | username           | password | assetName     | USD |
      | kyb001ao@kyb.co.in | 12345678 | KYB 005 Asset | USD |


    # @smoke
    # Scenario3
    Scenario Outline: Test that Corporate user can remove AM role to a User
        Given I navigate to Investor Portal to login as an Investor
        When User signs in with correct username <username> and correct password <password>
        Then A verified Corporate user can navigate to team member tab an asset <teamMemberUrl>
        Then Click edit role for the user <teamMemberName>
        Then Remove  access as <Admin> to the Team member <level>
        Then Click save button

        Examples:
            | username         | password   | teamMemberUrl     | teamMemberName     | Admin  | level | Role   | teamMemberPassword |
            | kyb001@kyb.co.in | Evident@01 | corporate/members | kyb001ao@kyb.co.in | role-5 | 4     | Admin  | 12345678           |


