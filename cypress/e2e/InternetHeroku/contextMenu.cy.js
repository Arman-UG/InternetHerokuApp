describe('Context clicks', () => {
    beforeEach(() => {
        cy.visit('https://the-internet.herokuapp.com/');
    });
    it('TC_001 (verify title)', () => {
        cy.get('[href="/context_menu"]').should('be.visible').click();
        cy.url().should('include', '/context_menu')
        cy.get('#content h3')
        .should('be.visible')
        .and('have.text', 'Context Menu');
    });

    it.only('TC_002 (Context click)', () => {
        cy.get('[href="/context_menu"]').should('be.visible').click();
        cy.get('#hot-spot')
        .should('be.visible')
        .rightclick();
        cy.on('window:alert', (text) => {
            expect(text).to.eq('You selected a context menu');
        })
    });
});