Feature: Login functionality

  Scenario: Successful login with valid credentials
    Given I am on the login page 
    When I enter username "standard_user" 
    And I enter password "secret_sauce"
    And I click the login button 
    Then I should see inventory page 
