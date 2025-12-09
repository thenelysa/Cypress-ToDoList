describe('Complete Todo', () => {
  beforeEach(() => {
    cy.visit('https://example.cypress.io/todo');
  });

  it('should mark a todo as completed', () => {
    cy.get('.todo-list li').first().as('firstTodo');

    cy.get('@firstTodo')
      .find('.toggle')
      .click();

    cy.get('@firstTodo')
      .should('have.class', 'completed');
  });
});
