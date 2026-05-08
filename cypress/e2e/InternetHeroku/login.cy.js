describe('login page of internet heroku web app', () => {
    beforeEach(() => {
        cy.visit('https://the-internet.herokuapp.com/login');
    });

    it('TestCase_001', () => {
        cy.url().should('include', '/login');   
        cy.get('#content h2')
          .should('have.text', 'Login Page');  
      
        cy.get('#username').as('name')
          .should('be.visible')
          .and('be.empty');
        cy.get('@name').type('tomsmith');
        cy.get('@name').should('have.value', 'tomsmith');

        cy.get('#password').as('pass')
          .should('be.visible')
          .and('be.empty');
        cy.get('@pass').type('SuperSecretPassword!');
        cy.get('@pass').should('have.value', 'SuperSecretPassword!');
        cy.get('.radius').should('exist').click();  

        cy.url().should('include', '/secure');

        cy.get('#flash').as('massage')
          .should('be.visible').and('contain.text', '\n            You logged into a secure area!\n            ×\n          ');

        cy.get('a[href="https://github.com/tourdedave/the-internet"]').invoke('hide');
        cy.get('#flash .close').click();

        cy.get('@massage').should('not.exist');
    });

    it('negative testing', () => {
        cy.get('#username').type("' OR 1=1 --");
        cy.get('#password').type('anything');
        cy.get('.radius').click();
        cy.get('#flash').should('contain.text', 'Your username is invalid!');
    });
 
});
