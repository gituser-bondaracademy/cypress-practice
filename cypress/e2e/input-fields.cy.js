/// <reference types="cypress" />

beforeEach('Login to Pet Clinic',() => {
    cy.env(['email', 'password']).then( env => {
        cy.loginToApplication(env.email, env.password)
    })
})

it('Home page is opened and Welcome message is displayed', () => {
    cy.get('.title').should('have.text', 'Welcome to Petclinic')
})

it('Home page is opened and Welcome message is displayed 2', () => {
    cy.get('.title').should('have.text', 'Welcome to Petclinic')
})

it('Home page is opened and Welcome message is displayed 3 ', () => {
    cy.get('.title').should('have.text', 'Welcome to Petclinic')
})