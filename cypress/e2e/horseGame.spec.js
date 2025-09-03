describe('Horse Game App', () => {
  it('generates and starts a race', () => {
    cy.visit('/');
    cy.contains('Horse Game');
    cy.get('.controls-section button').contains('Generate racing').click();
    cy.get('.controls-section button').contains('Start').should('be.enabled').click();
    cy.get('.horse-icon').should('exist');
  });
});
