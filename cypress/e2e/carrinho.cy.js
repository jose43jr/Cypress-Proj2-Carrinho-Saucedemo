// Projeto 02 - Fluxo de Carrinho no SauceDemo
// Objetivo: validar adicionar item, visualizar carrinho, remover item e iniciar checkout

describe("Carrinho - SauceDemo", () => {
  // Antes de cada teste:
  // 1. Acessa a página de login
  // 2. Faz login com usuário válido
  // 3. Garante que está na página de inventário (produtos)
  beforeEach(() => {
    cy.visit("https://www.saucedemo.com/");

    // login válido
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();

    // valida que entrou na área logada (lista de produtos)
    cy.url().should("include", "/inventory.html");
    cy.get(".title").should("contain.text", "Products");
  });

  it("Deve adicionar um produto ao carrinho e exibir no carrinho", () => {
    // Adiciona um item específico (ex: Sauce Labs Backpack)
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Valida que o ícone do carrinho mostra "1"
    cy.get(".shopping_cart_badge").should("contain.text", "1");

    // Abre o carrinho
    cy.get(".shopping_cart_link").click();

    // Valida que o item escolhido está listado no carrinho
    cy.get(".cart_item").should("have.length", 1);
    cy.get(".inventory_item_name").should(
      "contain.text",
      "Sauce Labs Backpack"
    );
  });

  it("Deve adicionar dois produtos, remover um e manter o outro", () => {
    // Adiciona dois itens diferentes
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // Valida badge "2" no carrinho
    cy.get(".shopping_cart_badge").should("contain.text", "2");

    // Abre o carrinho
    cy.get(".shopping_cart_link").click();

    // Deve haver 2 itens inicialmente
    cy.get(".cart_item").should("have.length", 2);

    // Remove um item (bike light, por exemplo)
    cy.get('[data-test="remove-sauce-labs-bike-light"]').click();

    // Agora deve restar só 1 item
    cy.get(".cart_item").should("have.length", 1);

    // Confirma que o que sobrou é a "Sauce Labs Backpack"
    cy.get(".inventory_item_name")
      .should("contain.text", "Sauce Labs Backpack")
      .and("not.contain.text", "Bike Light");
  });

  it("Deve iniciar o checkout a partir do carrinho", () => {
    // Adiciona um item
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Vai pro carrinho
    cy.get(".shopping_cart_link").click();

    // Clica no botão Checkout
    cy.get('[data-test="checkout"]').click();

    // Valida que estamos na tela de informações do comprador
    cy.url().should("include", "/checkout-step-one.html");
    cy.get(".title").should("contain.text", "Checkout");
  });
});
