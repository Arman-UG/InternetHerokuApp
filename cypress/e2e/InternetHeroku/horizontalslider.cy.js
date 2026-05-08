describe('Navigate the slider', () => {
    it('slider should be work', () => {
        cy.visit('https://the-internet.herokuapp.com/horizontal_slider');
        cy.get('#range').should('be.visible').and('have.text', 0);
        
        cy.get('input[type="range"]').as('slider').should('be.visible');

        const values1 = [0, 1, 2, 3, 4, 5];

        values1.forEach((value) => {
            cy.get('@slider').invoke('val', value).trigger('change');
            cy.get('#range').should('have.text', value);
        });

        const values2 = [5, 4, 3, 2, 1, 0];

        values2.forEach((value) => {
            cy.get('@slider').invoke('val', value).trigger('change');
            cy.get('#range').should('have.text', value);
        })
    });
});
