describe('Filter Todos', () => {
  beforeEach(() => {
    cy.visit('https://example.cypress.io/todo');
  });

  it('should filter completed todos', () => {
    cy.contains('Completed').click();
    cy.get('.todo-list li').each(($el) => {
      cy.wrap($el).should('have.class', 'completed');
    });
  });

  it('should filter active todos', () => {
    cy.contains('Active').click();
    cy.get('.todo-list li').each(($el) => {
      cy.wrap($el).should('not.have.class', 'completed');
    });
  });
});
