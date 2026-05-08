describe('Navigate the hover page', () => {
    it('Mouse should be hover and value must be got', () => {
        cy.visit('https://the-internet.herokuapp.com/hovers');

        cy.get('img[src="/img/avatar-blank.jpg"]').as('images');

        cy.get('@images').each(($img, index) => {
            cy.wrap($img).trigger('mouseover');
            cy.get('.figcaption').invoke('show').eq(index).should('be.visible').and('contain.text', `name: user${index + 1}`);
        });
    });
});