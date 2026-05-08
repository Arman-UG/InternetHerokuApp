describe('Navigate the new window page', () => {
    it('New window should be trigger', () => {
        cy.visit('https://the-internet.herokuapp.com/windows');

        cy.contains('Click Here').should('be.visible').click();
        cy.url().should('include', '/windows/new');
    });
});