describe('Add Remove Element Page testing', () => {
    beforeEach(() => {
        cy.visit('https://the-internet.herokuapp.com/');
    });
    it('TC_001 (Redirect on the page)', () => {
        cy.get('a[href="/add_remove_elements/"]')
        .should('be.visible')
        .and('contain.text', 'Add/Remove Elements')
        .click();

        cy.url().should('include', 'add_remove_elements/');

        cy.get('#content h3')
        .should('be.visible')
        .and('have.text','Add/Remove Elements');
    });

    it('TC_002 (Buttons testing)', () => {
        cy.get('a[href="/add_remove_elements/"]')
        .click();
        
        cy.contains('button', 'Add Element').as('add')
        .should('be.visible')
        .click();
        
        cy.get('#elements').as('eleBox');
        cy.contains('button', 'Delete')
        .should('be.visible');
        
        cy.get('@add').click();
        cy.get('@eleBox').children()
        .should('have.length', 2);
        
        cy.contains('button', 'Delete').first().click();
        
        cy.get('@eleBox').children()
        .should('have.length', 1);
        
        cy.contains('button', 'Delete').last().click();
        
        cy.get('@eleBox').children()
        .should('have.length', 0);
    });
});