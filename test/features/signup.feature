Feature: User registration on Automation Exercise

  Background:
    Given the user navigates to the signup page

  @positive
  Scenario Outline: Successful registration with valid data
    When the user fills the signup form with name "<name>" and email "<email>"
    And submits the form
    And fills the account information
    And creates the account
    Then the user should see the message "ACCOUNT CREATED!"
    And the user logs out

    Examples:
      | name   | email                              |
      | Laura  | laura_<random>@testmail.com        |
      | Carlos | carlos_<random>@testmail.com       |
      | Ana    | ana_<random>@testmail.com          |
      | Sofia  | sofia_<random>@testmail.com        |

  @negative
  Scenario: Registration with existing email
    When the user fills the signup form with name "Repetido" and an existing email
    And submits the form
    Then the user should see an error message "Email Address already exist!"

  @negative
  Scenario: Registration with empty name
    When the user fills the signup form with name "" and a random email
    And submits the form
    Then the user should see a required field error message

  @negative
  Scenario: Registration with invalid email format
    When the user fills the signup form with name "Maria" and email "invalid_email"
    And submits the form
    Then the user should see an invalid email format error message