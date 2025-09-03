Cypress.Commands.add("registerCustomer", (email, password) => {
  cy.visit("/#/register");

  cy.get("#emailControl").type(email);
  cy.get("#passwordControl").type(password);
  cy.get("#repeatPasswordControl").type(password);

  cy.get("#mat-select-2").click();
  cy.contains("Your favorite movie?").click();

  cy.get("#securityAnswerControl").type("batman");

  cy.get("#registerButton").click();
});

Cypress.Commands.add("login", (email, password) => {
  cy.visit("/#/login");
  cy.wait(2000);

  cy.get("#email").should("exist").click().type(email, { force: true });
  cy.get("#password").should("exist").click().type(password, { force: true });

  cy.get("#loginButton").should("exist").click({ force: true });
});
