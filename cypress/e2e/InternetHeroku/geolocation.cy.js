describe('Navigate the geolocation page', () => {
    it('Uer should be able to ge present location', () => {
        cy.visit('https://the-internet.herokuapp.com/geolocation');

        cy.contains('Where am I?').should('be.visible').click();
        cy.on('window:alert', (location) => {
            expect(location).to.contain('Latitude:');
            expect(location).to.contain('Longitude:');
        });

    });
});