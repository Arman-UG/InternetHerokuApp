describe('Dropdown Testing', () => {
    beforeEach(() => {
        cy.visit('https://the-internet.herokuapp.com/');
    });
    it('TC_001 (redirect on dropdown page)', () => {
        cy.get('a[href="/dropdown"]')
        .should('be.visible')
        .and('have.text', 'Dropdown')
        .click();
    });

    it('TC_002 (verify the title)', () => {
        cy.get('a[href="/dropdown"]').click();
        cy.url().should('include', '/dropdown')
        cy.get('#content h3')
        .should('be.visible')
        .and('have.text', 'Dropdown List');
    });

    it.only('TC_003 (verify dropdown is working)', () => {
        cy.get('a[href="/dropdown"]').click();
        cy.get('#dropdown').as('dp')
        .should('be.visible');
        cy.get('@dp').select('Option 1').should('have.value', 1);
        cy.get('@dp').select('Option 2').should('have.value', 2);

    });
});