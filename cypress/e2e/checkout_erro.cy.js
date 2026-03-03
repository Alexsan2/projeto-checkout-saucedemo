describe('Projeto ADFDC - Cenários de Erro', () => {

  it('ADFDC-2: Deve exibir erro ao tentar checkout sem sobrenome', () => {
    // 1. Login
    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()

    // 2. Adicionar item e ir para checkout
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('.shopping_cart_link').click()
    cy.get('[data-test="checkout"]').click()

    // 3. Preencher Nome e CEP, mas DEIXAR SOBRENOME VAZIO
    cy.get('[data-test="firstName"]').type('Alex Sandro')
    cy.get('[data-test="postalCode"]').type('72210262')
    
    // 4. Tentar continuar
    cy.get('[data-test="continue"]').click()

    // 5. VALIDAR A MENSAGEM DE ERRO
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Error: Last Name is required')
  })

})