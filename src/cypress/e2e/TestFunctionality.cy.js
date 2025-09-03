const { v4: uuidv4 } = require("uuid");

describe("Testing Functionality", () => {
  const email = "testuser" + uuidv4() + "@example.com";
  const password = "testpassword";

  before(() => {
    cy.visit("http://localhost:3000");
    clickBanners();
    cy.registerCustomer(email, password);
    cy.wait(5000);
  });

  beforeEach(() => {
    cy.visit("http://localhost:3000");
  });

  function clickBanners() {
    cy.visit("/#/");

    cy.contains("Dismiss")
      .should("exist")
      .then((element) => element.click());
    cy.contains("Me want it!").click();
  }

  it("should log in with valid credentials", () => {
    cy.login(email, password);
    cy.logoutButton().should("be.visible");
  });

  it("should not log in with invalid credentials", () => {
    cy.login("NoValidEmail", password);
    cy.logoutButton().should("not.exist");
  });

  it("item should be added to basket", () => {
    cy.login(email, password).then(() => {
      cy.addToBasket();
      cy.basket()
        .find(".mat-row > .cdk-column-product")
        .first()
        .invoke("text")
        .then((text) => {
          expect(text).to.contain("Apple Juice");
        });
    });
    // cy.basket().should('contain', `mat-cell:contains('${product}')`);
    // cy.basket();
    // expect(password1).not.equal(password2);
  });
});
