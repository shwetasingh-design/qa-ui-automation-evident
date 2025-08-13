Feature: Test the permissions of team memebers for an organization

 Featuere to test Team Members roles and accesses



    # @smoke
    # Scenario1
    Scenario Outline: Test that Corporate user can assign Fund Manager role to a User
        Given I navigate to Investor Portal to login as an Investor
        When User signs in with correct username <username> and correct password <password>
        Then A verified Corporate user can navigate to team member tab an asset <teamMemberUrl>
        Then Click edit role for the user <teamMemberName>
        Then Provide required access <FM> to the Team member <level>
        Then Click save button

        Examples:
            | username         | password   | teamMemberUrl     | teamMemberName     | FM     | Role  | teamMemberPassword |level|
            | kyb001@kyb.co.in | Evident@01 | corporate/members | kyb001ao@kyb.co.in | role-3 | FM    | 12345678           |5    |


 # @smoke
  # Scenario2
  Scenario Outline: Validate that Fund Manager can raise Add Fund request
    Given I navigate to Investor Portal to login as an Investor
    When User signs in with correct username <username> and correct password <password>
    Then Investor clicks Portfolio header link to navigate to Portfolio Page
    Then Validate Currency tab
    Then Validate the column value as <USD> under Currency Tab and click add fund
    Then Validate Add fund using Bank Transfer
    Then Log out of the investor portal
    When User signs in with correct username <adminUsername> and correct password <adminPassword>
    Then User clicks Owner Account
    Then User clicks Service Requests tab to view any request
    Then Approve <AddMoney> request which is in <Open> state
    Then Validate that for <AddMoney> request <Approved> status shows

    Examples:
      | username           | password   | assetName     | USD | adminUsername        | AddMoney | Open |Approved| adminPassword |
      | kyb001ao@kyb.co.in | 12345678   | KYB 005 Asset | USD | hemant@evident.capital| AddMoney | Open |Approved| Evident@01    |


# @smoke
  # Scenario3
  Scenario Outline: Validate the Fund Manager can raise withdraw money request
    Given I navigate to Investor Portal to login as an Investor
    When User signs in with correct username <username> and correct password <password>
    Then Investor clicks Portfolio header link to navigate to Portfolio Page
    Then Validate Currency tab
    Then Validate the column value as <USD> under Currency Tab and click withdraw fund
    Then Validate Withdraw fund using Bank Withdrawal
    Then Log out of the investor portal
    When User signs in with correct username <adminUsername> and correct password <adminPassword>
    Then User clicks Owner Account
    Then User clicks Service Requests tab to view any request
    Then Approve <WithdrawMoney> request which is in <Open> state
    Then Validate that for <WithdrawMoney> request <Approved> status shows

    Examples:
      | username           | password |  adminUsername         | Open | WithdrawMoney |Approved|adminPassword|
      | kyb001ao@kyb.co.in | 12345678 |  hemant@evident.capital| Open | WithdrawMoney |Approved|Evident@01 |


 # @smoke
    # Scenario4
    Scenario Outline: Test that Corporate user can remove FM role to a User
        Given I navigate to Investor Portal to login as an Investor
        When User signs in with correct username <username> and correct password <password>
        Then A verified Corporate user can navigate to team member tab an asset <teamMemberUrl>
        Then Click edit role for the user <teamMemberName>
        Then Remove  access as <FM> to the Team member <level>
        Then Click save button

        Examples:
            | username         | password   | teamMemberUrl     | teamMemberName     | FM     | level | Role | teamMemberPassword |
            | kyb001@kyb.co.in | Evident@01 | corporate/members | kyb001ao@kyb.co.in | role-3 | 5     | FM   | 12345678           |
