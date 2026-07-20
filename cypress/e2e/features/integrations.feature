Feature: Integrations page

  Background:
    Given I open the integrations page

  Scenario: Clicking Asana opens Asana article
    When I click Asana link button
    Then The URL should include "asana"
    And Back to integrations button should be visible

  Scenario: Search Asana in a search field
    When I search type "Asana" in serch field
    Then I see Asana link button
    And I dont see Quickbooks link button

  Scenario: Select Accounting and Finance filter option
    When I click Accounting and Finance filter option
    Then I see Quickbooks link button
    And I dont see Asana link button


