Feature: Contact Us form

  Background:
    Given I open the Contact Us page

  Scenario: Submit empty form shows validation error
    When I click the submit button
    Then the URL should include "contact-us"
    And the reason validation error message should be visible

  Scenario: Submit form with valid data submitted without an error
    When I fill in the contact form with valid random user data
    Then the entered first name should match the generated user data
    And the entered last name should match the generated user data
    And the entered email should match the generated user data
    And the entered phone should match the generated user data
    And the entered additional info should match the generated user data
