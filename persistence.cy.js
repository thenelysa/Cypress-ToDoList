describe('Todo Persistence', () => {
  beforeEach(() => {
    cy.visit('https://example.cypress.io/todo');
  });

  it('should persist todos after page reload', () => {
    const task = "Persistent task";

    cy.get('.new-todo')
      .type(task + '{enter}');

    cy.reload();

    cy.get('.todo-list li')
      .should('contain', task);
  });
});
