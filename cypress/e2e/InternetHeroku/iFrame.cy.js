describe('Navigate the Iframes', () => {

  it('Iframes should work fine', () => {

    cy.visit('https://the-internet.herokuapp.com/tinymce');

    cy.get('#mce_0_ifr')
      .its('0.contentDocument.body')
      .should('not.be.empty')
      .then(cy.wrap)
      .type('Hello world from Cypress!')

  });

});