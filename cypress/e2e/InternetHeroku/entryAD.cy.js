describe('Navigate Entry-AD page', () => {
    before(() => {
        cy.visit('https://the-internet.herokuapp.com/entry_ad'); //I can add this line inside IT also but I think it's more better way.
    });
    it('Modal should be appear, Users can close and Reopen the Modal', () => {
        cy.get('.modal').should('be.visible');
        cy.get('.modal-footer p').should('be.visible').click();
        cy.get('.modal').should('not.be.visible');

        cy.get('#restart-ad').should('be.visible').click();
        cy.get('.modal').should('be.visible');
        //If user want
        cy.get('.modal-footer p').click();
    });
});