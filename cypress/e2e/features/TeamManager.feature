Feature: Test the permissions of team memebers for an organization

     # @smoke
        # Scenario1
        Scenario Outline: Test that Corporate user can assign Team Manager role to a User
            Given I navigate to Investor Portal to login as an Investor
            When User signs in with correct username <username> and correct password <password>
            Then A verified Corporate user can navigate to team member tab an asset <teamMemberUrl>
            Then Click edit role for the user <teamMemberName>
            Then Provide required access <TM> to the Team member <level>
            Then Click save button

            Examples:
                | username         | password   | teamMemberUrl     | teamMemberName     | TM     | Role         | teamMemberPassword |level |
                | kyb001@kyb.co.in | Evident@01 | corporate/members | kyb001ao@kyb.co.in | role-2 | Team Manager | 12345678           |3     |


    # @smoke
    # Scenario2
    Scenario Outline: Test that Team Manager can add a team member,archive memebers and edit their roles
        Given I navigate to Investor Portal to login as an Investor
        When User signs in with correct username <username> and correct password <password>
        Then A verified Corporate user can navigate to team member tab an asset <teamMemberUrl>
        Then Click Add Member button and provide email
        Then Provide required access <TM> to the Team member <level>
        Then Click save button
        Then Archive the team member
        Then Team Manager can edit the role of another member
        Then Provide required access <FM> to the Team member <FMLevel>
        Then Click save button
        Then Team Manager can edit the role of another member
        Then Remove  access as <FM> to the Team member <level>
        Then Click save button


        Examples:
            | username           | password | teamMemberUrl     | teamMemberName     | TM     | Role         | teamMemberPassword | level |FM | FMLevel|
            | kyb001ao@kyb.co.in | 12345678 | corporate/members | kyb001ao@kyb.co.in | role-2 | Team Manager | 12345678           | 3     |role-3|5 |


# @smoke
    # Scenario3
    Scenario Outline: Test that Corporate user can remove TM role to a User
        Given I navigate to Investor Portal to login as an Investor
        When User signs in with correct username <username> and correct password <password>
        Then A verified Corporate user can navigate to team member tab an asset <teamMemberUrl>
        Then Click edit role for the user <teamMemberName>
        Then Remove  access as <TM> to the Team member <level>
        Then Click save button

        Examples:
            | username         | password   | teamMemberUrl     | teamMemberName     | TM     | level | Role | teamMemberPassword |
            | kyb001@kyb.co.in | Evident@01 | corporate/members | kyb001ao@kyb.co.in | role-2 | 5     | TM  | 12345678           |
