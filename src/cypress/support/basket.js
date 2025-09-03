Cypress.Commands.add("addToBasket", () => {
  cy.get('span:contains("Add to Basket")').should("be.visible").first().click();
  cy.get('span:contains("Placed")').should("be.visible");
});

Cypress.Commands.add("basket", () => {
  cy.visit("/#/");
  cy.get(".mat-toolbar-row > .mat-focus-indicator.ng-star-inserted")
    .should("be.visible")
    .click();
  return cy.get("app-purchase-basket");
});
