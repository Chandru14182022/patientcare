Feature: Login Functionality

  Scenario: Successful Login

    Given User launches application
    When User enters username and password
    And User clicks Sign In button
    Then User should login successfully