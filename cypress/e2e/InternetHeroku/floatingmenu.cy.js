describe('Navigate the floating menu', () => {
    beforeEach(() => {
        cy.visit('https://the-internet.herokuapp.com/floating_menu');
    });
    it('Menu should be float when users scroll down or up to the Page', () => {
        cy.contains('Floating Menu').should('be.visible');
        cy.get('#menu').should('be.visible');

        const menuItems =['Home', 'News', 'Contact', 'About'];

        menuItems.forEach((item) => {
            cy.contains('#menu a', item)
            .should('be.visible')
            .click();

            cy.url().should('include','#', '${item.toLowerCase()}');
        })

        cy.scrollTo('bottom');

        cy.get('#menu').should('be.visible');

        cy.scrollTo('top');
        cy.get('#menu')
        .should('be.visible');
    });
});