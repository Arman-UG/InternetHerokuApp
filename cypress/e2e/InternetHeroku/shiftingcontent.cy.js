describe('Navigate the Shifting content page', () => {
    it('Validate the Shifting content functionality', () => {
        cy.visit('https://the-internet.herokuapp.com/shifting_content');

        cy.contains('Example 1: Menu Element').should('be.visible').click();
        cy.url().should('include', '/menu');
        
    });
});