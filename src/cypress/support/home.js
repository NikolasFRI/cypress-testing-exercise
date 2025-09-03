Cypress.Commands.add("logoutButton", () => {
  cy.visit("/#/");
  cy.get("#navbarAccount").click();
  return cy.get("#navbarLogoutButton");
});

Cypress.Commands.add("logout", () => {
  cy.visit("/#/");
  cy.get("#navbarAccount").click();
  cy.get("#navbarLogoutButton").click();
});
