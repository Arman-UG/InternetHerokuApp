describe('Dynamic loading Page Testing', () => {
    beforeEach(() => {
        cy.visit('https://the-internet.herokuapp.com/');
    });
    it('TC_001 Verify the title', () => {
        cy.get('#content h2')
        .should('be.visible').and('have.text', 'Available Examples');
    });

    it('TC_002 Redirect on the page', () => {
        cy.get('a[href="/dynamic_loading"]').should('be.visible').and('have.text', 'Dynamic Loading').click();

        cy.url().should('include', '/dynamic_loading');
        
        cy.get('a[href="/dynamic_loading/1"]').as('link-A').should('be.visible').and('contain.text', 'Example 1: Element on page that is hidden');
        cy.get('a[href="/dynamic_loading/2"]').as('link-B').should('be.visible').and('contain.text', 'Example 2: Element rendered after the fact');

        cy.get('@link-A').click();

        cy.url().should('include', '/1');

        cy.get('#content h4').should('be.visible').and('contain.text','Example 1: Element on page that is hidden');
        cy.get('#start button').invoke('show').should('be.visible').click();
        cy.get('#loading').should('be.visible');
        cy.wait(5000)
        cy.get('#finish h4').invoke('show').should('be.visible').and('have.text', 'Hello World!');

        cy.visit('https://the-internet.herokuapp.com/');

    })

});