describe('Projeto ADFDC - Fluxo de Compra', () => {
  
  it('ADFDC-1: Deve realizar a compra de uma mochila com sucesso', () => {
    // 1. Visitar o site
    cy.visit('https://www.saucedemo.com/')

    // 2. Fazer Login
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()

    // 3. Adicionar a Mochila (Backpack) ao carrinho
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    
    // 4. Ir para o carrinho e clicar em Checkout
    cy.get('.shopping_cart_link').click()
    cy.get('[data-test="checkout"]').click()

    // 5. Preencher dados de entrega (Seus dados salvos!)
    cy.get('[data-test="firstName"]').type('Alex Sandro')
    cy.get('[data-test="lastName"]').type('Santos')
    cy.get('[data-test="postalCode"]').type('72210262')
    
    // 6. Finalizar a compra
    cy.get('[data-test="continue"]').click()
    cy.get('[data-test="finish"]').click()

    // 7. Validar que a compra foi concluída
    cy.get('.complete-header').should('have.text', 'Thank you for your order!')
  })

})