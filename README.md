# Cypress Automated Testing

This project demonstrates automated functional testing using **Cypress** to evaluate a small part of the OWASP Juice Shop application.  
The tests cover **four use cases** and one **vulnerability (SQL Injection)**.

---

## Installation

Cypress was installed via npm. After installation, I launched Cypress and created my first spec file:

```bash
npm install cypress --save-dev
npx cypress open
```

---

## Test Structure

The main test file is **`TestFunctionality.cy.js`**, which contains all the test cases.  
Reusable methods were extracted into the `support` folder as Cypress Commands, grouped by functionality:

### User

Handles login and registration:

- **Login**
- **Register**

### Home

Handles actions on the home page:

- **Logout**
- **Verify login status**

### Basket

Handles basket-related actions:

- **Add item to basket**
- **Retrieve basket contents**

---

## Commands

### user.js

- **registerCustomer** – Registers a new user with the given parameters. A 5-second wait is applied afterward to ensure the user is properly created in the database.
- **login** – Logs in a user with the provided credentials. Includes a 2-second wait to avoid timing issues and uses `{force: true}` along with explicit `click()` to ensure fields are correctly selected.

```javascript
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
```

---

### home.js

- **logoutButton** – Returns the logout button element for visibility checks.
- **logout** – Logs out the user (can be called from any page, but implemented on the home page).

```javascript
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
```

---

### basket.js

- **addToBasket** – Adds the first available item to the basket.
- **basket** – Returns the basket contents.

```javascript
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
```

---

## Test Cases (TestFunctionality.cy.js)

The tests cover:

- Login with valid credentials
- Login with invalid credentials
- Adding an item to the basket
- SQL Injection

A unique email address is generated using `uuidv4` (installed via npm):

```bash
npm install uuid
```

```javascript
const { v4: uuidv4 } = require("uuid");

describe("Testing Functionality", () => {
  const email = "testuser" + uuidv4() + "@example.com";
  const password = "testpassword";

  before(() => {
    cy.visit("https://demo.owasp-juice.shop");
    clickBanners();
    cy.registerCustomer(email, password);
    cy.wait(5000);
  });

  beforeEach(() => {
    cy.visit("https://demo.owasp-juice.shop");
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

  it("should add an item to the basket", () => {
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
  });
});
```

---

## Test Results

![Test Results](test-results.png)
