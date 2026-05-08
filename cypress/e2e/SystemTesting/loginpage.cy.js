// const { should } = require("chai");

describe('Navigate the login page', () => {
    beforeEach(() => {
        cy.visit('http://127.0.0.1:5500/loginpage.html#login');
    });
    it('TC_01 verify the Title', () => {
        cy.get('.logo-text')
        .should('be.visible')
        .and('contain.text', 'SecurePortal');
    });

    it('TC_02 Users should be able to see the welcome back message', () => {
        cy.get('h1').should('contain.text', 'Welcome back');
    });

    it('Users should be able to Login', () => {
        cy.get('[data-cy="username-input"]').as('name').should('be.visible').and('be.empty');
        cy.get('@name').type('admin')
        .should('have.value', 'admin');

        cy.get('[data-cy="password-input"]').as('pass');
        cy.get('@pass').should('be.visible').and('be.empty')
        .type('Admin@123');

        cy.get('#eye-icon').should('exist').click();
        cy.get('@pass').should('have.attr', 'type', 'text');
        cy.get('#eye-icon').invoke('show').click();
        cy.get('@pass').should('have.attr', 'type', 'password');

        cy.get('.remember-label').should('have.text', 'Remember me');
        cy.get('#remember-me').as('checkbox').should('be.empty');
        cy.get('@checkbox').check();
        cy.get('@checkbox').should('be.checked');

        cy.get('#login-btn').as('login').should('exist').and('contain.text','Sign In').click();

        cy.get('#dashboard-page').as('db').should('be.visible');

        cy.get('#logout-btn').should('exist').click();

        cy.get('#forgot-link').should('exist').click();

        // cy.get('#back-to-login h2').should('contain.text','Reset Password');

        cy.get('#reset-email').type('arrautomation001@gmail.com');        

        cy.get('#reset-btn').should('exist').click();
        cy.get('#reset-success').should('be.visible').and('contain.text', 'Reset link sent! Check your inbox.')

        cy.get('#back-to-login').should('exist').click();

        cy.get('@name').clear().type('test.user');
        cy.get('@pass').type('T3st@Pass');
        cy.get('@login').click();
        cy.get('@db').should('be.visible');
    });
});