describe('Navigate the key press page', () => {
    it('Validate the key press functionality', () => {
        cy.visit('https://the-internet.herokuapp.com/key_presses');

        // press enter key
        cy.get('#target').should('be.visible').type('{enter}');
        // press tab key
        cy.get('#target').trigger('keydown', { key: 'Tab' });

    });
});