describe('UI Automation Tests', () => {

  beforeEach(() => {
    cy.visit('cypress/e2e/ui-demo.html');
  });

  it('Text Field Interaction', () => {
    cy.get('#name')
      .type('Dipak')
      .should('have.value', 'Dipak');

    cy.get('#email')
      .type('dipak@example.com')
      .should('have.value', 'dipak@example.com');
  });

  it('Dropdown Selection', () => {
    cy.get('#role')
      .select('QA')
      .should('have.value', 'qa');
  });

  it('Autocomplete Selection', () => {
    cy.get('#search')
      .type('India')
      .should('have.value', 'India');
  });

  it('Table Validation', () => {
    cy.get('table tbody tr')
      .eq(0)
      .within(() => {
        cy.get('td').eq(0).should('contain', 'Dipak');
        cy.get('td').eq(1).should('contain', 'QA');
      });
  });

});
