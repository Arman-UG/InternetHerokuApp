describe('Checkbox Page', () => {
    beforeEach(() => {
        cy.visit('https://the-internet.herokuapp.com/');
    });
    it('TestCase_001 (verify checkbox page)', () => {
        cy.get('a[href="/checkboxes"]')
          .should('be.visible')
          .and('have.text', 'Checkboxes')
          .click();

        cy.url().should('include', '/checkboxes');
    });

    it('TestCase_002 (verify the title of the page)', () => {
        cy.get('a[href="/checkboxes"]').click();

        cy.get('#content h3').should('be.visible').and('have.text', 'Checkboxes');

        cy.get('#checkboxes input').first().as('box1').check();
        cy.get('#checkboxes input').eq(1).as('box2')

        cy.get('@box1').then(($box1) => {
            if($box1.is(':checked')){
                cy.get('@box2').uncheck();
            }
        })
    });
});