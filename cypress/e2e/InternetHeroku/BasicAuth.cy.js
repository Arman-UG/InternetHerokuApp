describe('', () => {
    beforeEach(() => {
        cy.visit('https://the-internet.herokuapp.com/', {
            auth:{
                username: 'admin',
                password: 'admin'
            }
        });
    });
    it('TC_001 (Redirect)', () => {
        cy.get('a[href="/basic_auth"]')
        .should('be.visible')
        .and('have.text', 'Basic Auth')
        .click();
    });

    it('TC_002 (verify Authentication success)', () => {
        cy.get('a[href="/basic_auth"]').click();

        cy.get('#content h3')
        .should('be.visible')
        .and('have.text', 'Basic Auth');

        cy.get('#content p')
        .should('be.visible')
        .and('contain.text', 'Congratulations! You must have the proper credentials.');
    });
});