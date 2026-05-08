describe('Navigate the Alerts in JavaScript', () => {
    it('Validate the alert messages', () => {
        cy.visit('https://the-internet.herokuapp.com/javascript_alerts');

        cy.contains('Click for JS Alert').should('be.visible').click();
        cy.on('window:alert', (str) => {
            expect(str).to.equal('I am a JS Alert');
        });

        cy.contains('Click for JS Confirm').should('be.visible').click();
        cy.on('window:confirm', (str) => {
            expect(str).to.equal('I am a JS Confirm');
        });

        cy.window().then((win) => {
            cy.stub(win, 'prompt').returns('Cypress Test');
        })
        cy.contains('Click for JS Prompt').should('be.visible').click();

        cy.contains('You entered: Cypress Test').should('be.visible');
    });
});