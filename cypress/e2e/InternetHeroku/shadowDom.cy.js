describe('Navigate the Shadow Dom page', () => {
    it('Validate the Shadow Dom functionality', () => {
        cy.visit('https://the-internet.herokuapp.com/shadowdom');
        cy.get('my-paragraph')
      .find('span')
      .should('contain.text', "Let's have some different text!");

      cy.get('my-paragraph')
      .shadow()
      .find('p')
      .should('contain.text', 'My default text');

      cy.get('my-paragraph')
      .find('li')
      .should('contain.text', 'In a list!');
    });
});