/**describe('Delete Todo', () => {
  beforeEach(() => {
    cy.visit('https://example.cypress.io/todo');
  });

  it('should delete a todo item', () => {
    cy.get('.todo-list li').first().as('firstTodo');

    cy.get('@firstTodo')
      .find('.destroy')
      .click({ force: true }); // hidden button

    cy.get('@firstTodo').should('not.exist');
  });
});**/
describe('Delete Todo', () => {
  beforeEach(() => {
    cy.visit('https://example.cypress.io/todo');
  });

  it('should delete the first todo item', () => {
    // Get initial count
    cy.get('.todo-list li')
      .as('items')
      .then(($items) => {
        const initialCount = $items.length;

        // Delete the first todo
        cy.get('@items')
          .first()
          .find('.destroy')
          .invoke('show')        // make hidden button visible
          .click();

        // Assert count decreased by 1
        cy.get('.todo-list li')
          .should('have.length', initialCount - 1);
      });
  });
});

