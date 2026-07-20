Feature: Main page

  Background:
    Given I open the main page

  @desktop
  Scenario: Products dropdown menu opens and at least 1 option is visible
    Then the nav menu should have 6 items
    When I click the Products menu button
    Then the Voice AI dropdown option should be visible

  @mobile
  Scenario: Products dropdown menu opens via the mobile burger menu
    Given I open the mobile burger menu
    Then the nav menu should have 6 items
    When I click the Products menu button
    Then the Voice AI dropdown option should be visible

  @desktop
  Scenario: 'Explore the stack' navigates and expands the wide layer view
    When I click the Explore the stack button
    Then the URL should include "#full-stack-detail"
    And the wide full-stack layer section should be visible
    When I expand layer 4 in the wide layer view
    Then the wide layer progress window should be visible

  @mobile
  Scenario: 'Explore the stack' navigates and expands the mobile layer accordion
    When I click the Explore the stack button
    Then the URL should include "#full-stack-detail"
    And layer 4 should be visible in the mobile accordion
    When I expand layer 4 in the mobile accordion
    Then layer 4 should be selected in the mobile accordion

  Scenario: Changing AI model updates pressed state for each available model
    When I change each available AI model and verify it becomes pressed

  Scenario: Successfully send a chat message to AI
    Given the default AI model is pressed
    When I intercept the AI inference request
    And I send a chat message "Hello" to the AI
    Then the AI response should return a 200 status
    And the AI response should be visible

  Scenario: Submit an empty AI chat message shows error message
    Given the default AI model is pressed
    When I submit an empty AI chat message
    Then the empty message error should be visible

  Scenario: Speech to Text option displays 3 model options
    When I click the Speech to Text button
    Then the Speech to Text tab should be selected
    And the Deepgram Flux option should be visible
    And the Deepgram Nova 3 option should be visible
    And the Whisper Large v3 Turbo option should be visible

  Scenario: Use-case panel switches from Healthcare to Ecommerce
    Then the Healthcare use-case panel should be a tabpanel
    When I click the Ecommerce use-case tab
    Then the Ecommerce use-case panel should be visible and a tabpanel
    And the Healthcare use-case tab should be visible and a tab

  Scenario: Footer social icons are visible and link to correct URLs
    Then the footer social icons should be visible and link to the correct URLs
