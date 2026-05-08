describe('Broken images Testing', () => {
    beforeEach(() => {
        cy.visit('https://the-internet.herokuapp.com/')
    });
    it('TC_001 (Navigation on broken images page)', () => {
        cy.get('a[href="/broken_images"]')
        .should('be.visible')
        .and('contain.text','Broken Images')
        .click();

        cy.url().should('include', '/broken_images');
    });

    it('TC_002 (Verify the title)', () => {
        cy.get('a[href="/broken_images"]').click();
        cy.get('#content h3')
        .should('be.visible')
        .and('have.text', 'Broken Images');
    });

    it.only('TC_003 (Image testing)', () => {
        cy.get('a[href="/broken_images"]').click();
        // cy.get('img[src="asdf.jpg"]').as('image1');
        // cy.get('@image1').then(($img) => {
        //     if('@image1'.naturalWidth === 0){
        //         cy.log('Broken image:'+ $img.attr('src'));
        //     }else{
        //         cy.log('Success:'+ $img.attr('src'));
        //     }
        // });
        cy.get('img').each(($img) => {
            if($img[0].naturalWidth === 0){
                cy.log('Broken image: '+ $img.attr('src'));
            }else{
                cy.log('Success: '+ $img.attr('src'));
            }
        })
    });
});