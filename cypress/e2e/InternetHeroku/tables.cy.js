describe('Navigate the tables', () => {
  it('Validate the tables data', () => {
    cy.visit('https://the-internet.herokuapp.com/tables');

    cy.get('#content h4')
      .should('be.visible')
      .and('contain', 'Example 1');

    cy.get('#table1 > thead > tr > th').should('have.length', 6);
    cy.get('#table1 > tbody > tr').should('have.length', 4);

    const rowData = [];

    cy.get('#table1 > tbody > tr').each(($row) => {
      // $row is a jQuery object, so use .text()
      const text = $row.text().trim();
      rowData.push(text);
    }).then(() => {
      // Now rowData contains all rows' text
      cy.log(JSON.stringify(rowData));

      // Example assertions
      expect(rowData[0]).to.include('Smith');
      expect(rowData[0]).to.include('John');
      expect(rowData.length).to.equal(4);
    });

    cy.get('#table2 > thead > tr > th').should('have.length', 6);
    cy.get('#table2 > tbody > tr').as('rows2').should('have.length', 4);

    const rowData2 = [];

    cy.get('@rows2').each(($row) => {
        const text = $row.text().trim();
        rowData2.push(text);
    }).then(() => {
        cy.log(JSON.stringify(rowData2));

        expect(rowData2[0]).to.include('Smith');
        expect(rowData2[0]).to.include('John');
        expect(rowData2[1]).to.include('Bach');
        expect(rowData2[1]).to.include('Frank');
        expect(rowData2.length).to.equal(4);
    });
  });
});
