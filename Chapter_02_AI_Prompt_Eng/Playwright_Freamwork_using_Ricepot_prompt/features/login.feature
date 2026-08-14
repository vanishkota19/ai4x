Feature: Salesforce Login
  As a Salesforce user
  I want to log in to the application
  So that I can access my CRM data securely

  Background:
    Given I am on the Salesforce login page

  @smoke @positive @login
  Scenario: Login with valid credentials
    When I login with valid Salesforce credentials
    Then I should be successfully logged in

  @regression @negative @login
  Scenario: Login with invalid credentials
    When I login with invalid Salesforce credentials
    Then I should see the invalid login error message

  @regression @negative @login
  Scenario: Login with a blank username
    When I login with a blank username
    Then I should see the invalid login error message

  @regression @negative @login
  Scenario: Login with a blank password
    When I login with a blank password
    Then I should see the invalid login error message

  @regression @login
  Scenario: Remember Me checkbox is checked
    When I check Remember Me
    Then the Remember Me checkbox should be checked

  @regression @positive @login
  Scenario Outline: Login with credentials
    When I login with username "<username>" and password "<password>"
    Then I should be successfully logged in

    Examples:
      | username           | password |
      | valid-username     | valid-password |
