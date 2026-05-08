describe('Navigate the redirect page', () => {
    it('Validate the redirect functionality', () => {
        cy.visit('https://the-internet.herokuapp.com/redirector');

        cy.contains('here').should('be.visible').click();

        cy.url().should('include', '/status_codes');

        cy.contains('200').should('be.visible').click();

        cy.url().should('include', '/status_codes/200');

        cy.contains('here').should('be.visible').click();
        cy.url().should('include', '/status_codes');
    });
});