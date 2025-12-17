Cypress.Commands.add('fillTextField', (selector, value) => {
  cy.get(selector).clear().type(value).should('have.value', value);
});
