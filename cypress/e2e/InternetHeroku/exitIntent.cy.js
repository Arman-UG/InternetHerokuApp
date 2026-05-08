describe('Navigate the exit intent page', () => {
    beforeEach(() => {
        cy.visit('https://the-internet.herokuapp.com/exit_intent');
    });
    it('Users should be able to leave the mouse cursor from the page and Modal should appear. ', () => {
        cy.get('.modal').should('not.be.visible');

        cy.document().trigger('mouseleave');
        cy.get('.modal').parent().invoke('show');
        cy.get('.modal').should('be.visible');

        cy.contains('Close').should('be.visible').click();
        cy.get('.modal').should('not.be.visible');

    });
});