describe('API Automation Tests', () => {
  const apiKey = Cypress.env('REQRES_API_KEY');

  it('Create User', () => {
    cy.request({
      method: 'POST',
      url: 'https://reqres.in/api/users',
      headers: { 'Authorization': `Bearer ${apiKey}` },
      body: { name: 'Dipak', job: 'QA' }
    }).then((res) => {
      expect(res.status).to.eq(201);
      expect(res.body).to.have.property('id');
      expect(res.body).to.have.property('createdAt');
    });
  });

  it('Read Users', () => {
    cy.request({
      method: 'GET',
      url: 'https://reqres.in/api/users?page=2',
      headers: { 'Authorization': `Bearer ${apiKey}` },
    }).then((res) => {
      expect(res.status).to.eq(200);
      res.body.data.forEach(user => {
        expect(user.email).to.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
      });
    });
  });

  it('Update User', () => {
    cy.request({
      method: 'PUT',
      url: 'https://reqres.in/api/users/2',
      headers: { 'Authorization': `Bearer ${apiKey}` },
      body: { name: 'Dipak Updated', job: 'QA Lead' }
    }).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body).to.have.property('updatedAt');
    });
  });

  it('Delete User', () => {
    cy.request({
      method: 'DELETE',
      url: 'https://reqres.in/api/users/2',
      headers: { 'Authorization': `Bearer ${apiKey}` },
    }).then((res) => {
      expect(res.status).to.eq(204);
    });
  });

});
