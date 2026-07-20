import BasePage from "./base.page";

class IntegrationsPage extends BasePage{
    constructor() {
        super()               
        this.url = '/integrations'   
    }   

    elements = {
        asanaBtn: () => cy.get('a[href="/integrations/asana"]'),    
        accountingFinanceFilter: () => cy.get('#7'),
        searchField: () => cy.get('[placeholder="Search integrations"]'),
        quickBooksBtn:() => cy.get('a[href="/integrations/quickbooks-online"]'), 
        backToIntegrationsBtn: () => cy.get('a[href="/integrations"]')
    }

    clickAsanaBtn() {
        this.elements.asanaBtn().click();
    }
    
    chooseAccountingFilter() {
        this.elements.accountingFinanceFilter().click()
    }

    typeInSerchField(text) {
        this.elements.searchField().type(text)
    }
}

export default new IntegrationsPage;