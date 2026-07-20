import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import integrationsPage from "../../e2e/pages/integrations.page";


Given ('I open the integrations page', () => {
    integrationsPage.openPage();
});

When ('I click Asana link button', () => {
    integrationsPage.clickAsanaBtn();
});

When ('I click Accounting and Finance filter option', () => {
    integrationsPage.chooseAccountingFilter()
});

When ('I search type {string} in serch field', (asana) => {
    integrationsPage.typeInSerchField(asana);
});

Then('I see Quickbooks link button', () => {
    integrationsPage.elements.quickBooksBtn().should('be.visible');
});

Then('I dont see Asana link button', () => {
    integrationsPage.elements.asanaBtn().should('not.exist'); 
});

Then ('The URL should include {string}', (asana) => {
    cy.url().should('include', asana);
});

Then ('Back to integrations button should be visible', () => {
    integrationsPage.elements.backToIntegrationsBtn().should('be.visible');
});

Then ('I see Asana link button', () => {
    integrationsPage.elements.asanaBtn().should('be.visible')
});

Then('I dont see Quickbooks link button', () => {
    integrationsPage.elements.quickBooksBtn().should('not.exist'); 
});
