describe('Navigate the notification page', () => {
    it('Validate the notification functionality', () => {
        cy.visit('https://the-internet.herokuapp.com/notification_message_rendered');

        cy.contains('Click here').should('be.visible').click();
        cy.get('img[src="/img/forkme_right_green_007200.png"]').invoke('hide');
        cy.get('#flash').should('be.visible').and('contain', 'Action successful');
    });
});