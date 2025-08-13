
Feature: Test Investor registration

    Feature to test that Investor is able to register

    Background:
       Given I navigate to Investor Portal to login as an Investor

    
    @smoke
    # Scenario1
    Scenario Outline: Test to validate the registration of an Investor and changes password
        When User joins in with correct username and correct password <password>
        Then User clicks Security Tab
        Then User clicks change password to change the old password <password> with new password <newPassword>
        #  Then Log out of the investor portal   
    
        Examples:
          | password    |newPassword |
          | Evident@01  |Evident@02  |
      
    @smoke
    # Scenario2
    Scenario Outline: Test to validate the registration of a corporate account and changes password
        When Corporate joins in with correct username and correct password <password>
        Then User clicks Security Tab
        Then User clicks change password to change the old password <password> with new password <newPassword>
    
        Examples:
          | password    | newPassword |
          | Evident@01  | Evident@02  |

    
  