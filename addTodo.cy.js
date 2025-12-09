describe('Add Todo', () => {
  beforeEach(() => {
    cy.visit('https://example.cypress.io/todo ');
  });

  it('should add a new todo item', () => {
    const newItem = "Learn Cypress";

    cy.get('.new-todo')
      .type(newItem + '{enter}');

    cy.get('.todo-list li')
      .last()
      .should('contain', newItem);
  });
});
