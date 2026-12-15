describe('Portfolio Application E2E Test', () => {
  it('loads the Home page and navigates through the portfolio', () => {
    cy.visit('/');
    cy.contains('Welcome to My Portfolio').should('be.visible');

    // Click the Learn More button on Home page
    cy.contains('Learn More About Me').click();
    cy.url().should('include', '/about');

    // Navigate to Projects and Contact pages
    cy.contains('Projects').click();
    cy.url().should('include', '/projects');

    cy.contains('Contact').click();
    cy.url().should('include', '/contact');
  });
});
