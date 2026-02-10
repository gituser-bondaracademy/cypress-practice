
// ---- DON'T MODIFY THIS CUSTOM COMMAND ----
Cypress.Commands.add('loginToApplication', (username, password) => {
  const log = Cypress.log({
    displayName: 'AUTH0 LOGIN',
    message: [`Authenticating | ${username}`],
    autoEnd: false,
  })
  log.snapshot('before')
  cy.session(`auth0-${username}`, () => {
    cy.visit('/')
    cy.origin('https://bondaracademy.us.auth0.com', { args: { username, password } }, ({ username, password }) => {
      cy.get('input#username').type(username)
      cy.get('input#password').type(password, { log: false })
      cy.contains('button[value=default]', 'Continue').click()
    }
    )
    cy.url().should('include', 'petclinic.bondaracademy.com')
    cy.get('.title').should('have.text', 'Welcome to Petclinic')
  },
    {
      validate() {
        cy.visit('/')
        cy.get('.title').should('have.text', 'Welcome to Petclinic')
        cy.url().should('include', 'petclinic.bondaracademy.com')
      },
    })
  log.snapshot('after')
  log.end()
  cy.visit('/')
})