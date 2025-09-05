@investor @signin @smoke
Feature: Sign in to the Evident Investor Portal
  Background:
    Given I am on the Evident sign in page
    And I should see the header "Sign in" and helper text "Welcome back."

  Scenario Outline: Sign in with data-driven credentials
    When I enter email "<email>"
    And I enter password "<password>"
    And I click the "Sign in" button
    Then the login outcome should be "<expected>"

    Examples:
      | email             | password      | expected|
      | rahul1808+@ind.com| Evident@2025  | market  |
      # | test.user+bad@mailinator.com | WrongPass1!   | invalid_credentials|


