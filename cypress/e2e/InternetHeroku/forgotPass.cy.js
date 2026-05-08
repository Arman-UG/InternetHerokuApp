
describe('Navigate the forgot pass page', () => {
    beforeEach(() => {
        cy.visit('https://the-internet.herokuapp.com/forgot_password');
    });
    it('Users should be able to retrieve pass', () => {
        cy.get('#email').as('mail')
        .should('be.empty')
        .type('fake@gmail.com');

        cy.get('@mail').should('have.value', 'fake@gmail.com');

        cy.contains('Retrieve password').should('be.visible').click();

        cy.contains('Internal Server Error').should('be.visible');
    });

});