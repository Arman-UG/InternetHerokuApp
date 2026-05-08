describe('DC Page testing', () => {
    beforeEach(() => {
        cy.visit('https://the-internet.herokuapp.com/');
    });
    it('TC_001 (redirect & verify the title)', () => {
        cy.get('a[href="/dynamic_content"]')
        .should('be.visible')
        .and('have.text', 'Dynamic Content')
        .click();
        cy.get('#content h3').should('have.text', 'Dynamic Content')

    });

    it('TC_002 (Image verification)', () => {
        cy.get('a[href="/dynamic_content"]').click();
        // cy.get('a[href="https://github.com/tourdedave/the-internet"]').invoke('attr', 'style', 'display:none');
        cy.get('#content img').first().invoke('attr', 'src').then((firstImg) => {
            cy.reload();
            cy.get('#content img').first().then(($img) => {
                try{
                    expect($img.attr('src')).not.to.eq(firstImg);
                    cy.log('✅ Image changed after reload')
                }catch (err) {
                    cy.log('⚠️ Image did not change after reload');
                    throw err;
                }
            });
        });
    });

    it('TC_003 (Text verification)', () => {
        cy.get('a[href="/dynamic_content"]').click();

        cy.get('.large-10').first().invoke('text').then((firstText) => {
            cy.reload();
            cy.get('.large-10').first().invoke('text').then((secondText) => {
                try {
                    expect(secondText).not.to.eq(firstText);
                    cy.log('✅ Text changed after reload')
                } catch (error) {
                    cy.log('⚠️ Text did not change after reload');
                    throw error;
                }
            })
        })

    });
});