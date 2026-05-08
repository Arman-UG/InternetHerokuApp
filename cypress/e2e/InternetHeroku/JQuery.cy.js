describe('Navigate the JQuery page', () => {
    it('Should display the correct title', () => {
        cy.visit('https://the-internet.herokuapp.com/jqueryui/menu');
        
        cy.contains('Enabled').should('be.visible').click();
        cy.contains('Back to JQuery UI').should('be.visible').click();

        cy.url().should('include', '/jqueryui');

        cy.contains('Menu').should('be.visible').click();

        cy.url().should('include', '/menu');

        cy.contains('Enabled').should('be.visible').click();
        cy.contains('Download').should('be.visible').click();
        cy.intercept('GET', '**/*.pdf').as('pdfDownload');

  });
});