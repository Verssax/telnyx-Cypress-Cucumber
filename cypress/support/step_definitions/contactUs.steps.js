import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import contactUsPage from "../../e2e/pages/contactUs.page";
import generateUser from "../../e2e/helper/userGenerator";

let userData;

Given('I open the Contact Us page', () => {
    contactUsPage.openPage();
});

When('I click the submit button', () => {
    contactUsPage.clickSubmitBtn();
});

Then('the URL should include {string}', (fragment) => {
    cy.url().should('include', fragment);
});

Then('the reason validation error message should be visible', () => {
    contactUsPage.elements.errSelectMsg().should('be.visible');
});

When('I fill in the contact form with valid random user data', () => {
    userData = generateUser();
    contactUsPage.fillUserData(userData);
});

Then('the entered first name should match the generated user data', () => {
    contactUsPage.elements.firstName().should('have.value', userData.firstName);
});

Then('the entered last name should match the generated user data', () => {
    contactUsPage.elements.lastName().should('have.value', userData.lastName);
});

Then('the entered email should match the generated user data', () => {
    contactUsPage.elements.email().should('have.value', userData.email);
});

Then('the entered phone should match the generated user data', () => {
    contactUsPage.elements.phone().should('have.value', userData.phone);
});

Then('the entered additional info should match the generated user data', () => {
    contactUsPage.elements.additionalInfo().should('have.value', userData.text);
});
