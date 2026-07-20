import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import mainPage from "../../e2e/pages/main.page";

Given('I open the main page', () => {
    mainPage.openPage();
});

Given('I open the mobile burger menu', () => {
    mainPage.navBar.elements.mobileBurgerMenu().should('be.visible');
    mainPage.openMobileBurgerMenu();
});

Then('the nav menu should have 6 items', () => {
    mainPage.navBar.elements.menuElements().should('have.lengthOf', 6);
});

When('I click the Products menu button', () => {
    mainPage.clickProductsBtn();
});

Then('the Voice AI dropdown option should be visible', () => {
    mainPage.navBar.elements.dropdownVoiceAiBtn().should('be.visible');
});

When('I click the Explore the stack button', () => {
    mainPage.clickExploreTheStackBtn();
});

Then('the wide full-stack layer section should be visible', () => {
    mainPage.elements.fullStackWide().should('be.visible');
});

When('I expand layer 4 in the wide layer view', () => {
    mainPage.clickLayer4Wide();
});

Then('the wide layer progress window should be visible', () => {
    mainPage.elements.layerWindowWide().should('be.visible');
});

Then('layer 4 should be visible in the mobile accordion', () => {
    mainPage.elements.fullStackLayer4().should('be.visible');
});

When('I expand layer 4 in the mobile accordion', () => {
    mainPage.clickLayer4Mobile();
});

Then('layer 4 should be selected in the mobile accordion', () => {
    mainPage.elements.fullStackLayer4().should('have.attr', 'aria-selected', 'true');
});

When('I change each available AI model and verify it becomes pressed', () => {
    const modelsList = mainPage.getModelLocatorsList();
    for (const model of modelsList) {
        mainPage.changeAiModel(model);
        model().should('have.attr', 'aria-pressed', 'true');
    }
});

Given('the default AI model is pressed', () => {
    mainPage.elements.aiModelDefault().should('have.attr', 'aria-pressed', 'true');
});

When('I intercept the AI inference request', () => {
    cy.intercept('POST', 'https://telnyx.com/api/inference').as('aiResponse');
});

When('I send a chat message {string} to the AI', (message) => {
    mainPage.elements.aiTextInput().type(message);
    mainPage.elements.aiSendBtn().click();
});

Then('the AI response should return a 200 status', () => {
    cy.wait('@aiResponse').its('response.statusCode').should('eq', 200);
});

Then('the AI response should be visible', () => {
    mainPage.elements.aiResponse().should('be.visible');
});

When('I submit an empty AI chat message', () => {
    mainPage.sendMessageToAi(true);
});

Then('the empty message error should be visible', () => {
    mainPage.elements.aiEmptyMsg().should('be.visible');
});

When('I click the Speech to Text button', () => {
    mainPage.clickSpeechToTextBtn();
});

Then('the Speech to Text tab should be selected', () => {
    mainPage.elements.aiSpeechToTextBtn().should('have.attr', 'aria-selected', 'true');
});

Then('the Deepgram Flux option should be visible', () => {
    mainPage.elements.aiSTTFLux().should('be.visible');
});

Then('the Deepgram Nova 3 option should be visible', () => {
    mainPage.elements.aiSTTNova().should('be.visible');
});

Then('the Whisper Large v3 Turbo option should be visible', () => {
    mainPage.elements.aiSTTWhisper().should('be.visible');
});

Then('the Healthcare use-case panel should be a tabpanel', () => {
    mainPage.elements.useCaseHealthcarePanel().should('have.attr', 'role', 'tabpanel');
});

When('I click the Ecommerce use-case tab', () => {
    mainPage.clickEcommerceUseCase();
});

Then('the Ecommerce use-case panel should be visible and a tabpanel', () => {
    mainPage.elements.useCaseEcommercePanel().should('be.visible')
        .and('have.attr', 'role', 'tabpanel');
});

Then('the Healthcare use-case tab should be visible and a tab', () => {
    mainPage.elements.useCaseHealthcareBtn().should('be.visible')
        .and('have.attr', 'role', 'tab');
});

Then('the footer social icons should be visible and link to the correct URLs', () => {
    cy.fixture('socialLinks').then((socials) => {
        mainPage.footer.elements.facebookIcon().should('be.visible')
            .and('have.attr', 'href', socials.facebook);
        mainPage.footer.elements.twitterIcon().should('be.visible')
            .and('have.attr', 'href', socials.twitter);
        mainPage.footer.elements.linkedInIcon().should('be.visible')
            .and('have.attr', 'href', socials.linkedIn);
    });
});
