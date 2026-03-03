describe('Projeto ADFDC - Testes Mobile', () => {

  beforeEach(() => {
    // Define a tela para o tamanho de um iPhone X antes de cada teste
    cy.viewport('iphone-x')
  })

  it('ADFDC-5: Deve realizar login e ver o carrinho na versão mobile', () => {
    cy.visit('https://www.saucedemo.com/')

    // Login
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()

    // Validar que o menu hambúrguer está visível (comum em mobile)
    cy.get('#react-burger-menu-btn').should('be.visible')

    // Adicionar produto e validar carrinho
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('.shopping_cart_link').should('be.visible').click()
    
    cy.get('[data-test="checkout"]').should('be.visible')
  })
})