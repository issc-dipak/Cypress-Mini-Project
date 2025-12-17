describe('E2E UI + API Flow', () => {
  const apiKey = Cypress.env('REQRES_API_KEY');

  it('Form Submission and API Validation', () => {

    // ✅ Cypress-approved way
    cy.visit('cypress/e2e/form-demo.html');

    cy.get('#name')
      .type('Dipak')
      .should('have.value', 'Dipak');

    cy.get('#email')
      .type('dipak@example.com')
      .should('have.value', 'dipak@example.com');

    cy.get('button[type="submit"]').click();

    cy.request({
      method: 'POST',
      url: 'https://reqres.in/api/users',
      headers: {
        Authorization: `Bearer ${apiKey}`
      },
      body: {
        name: 'Dipak',
        job: 'QA'
      }
    }).then((res) => {
      expect(res.status).to.eq(201);
      expect(res.body).to.have.property('id');
      expect(res.body).to.have.property('createdAt');
    });
  });
});
