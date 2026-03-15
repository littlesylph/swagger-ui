describe("Render Webhooks grouped by tags", () => {
  describe("OpenAPI 3.1.x with tagged webhooks", () => {
    const baseUrl =
      "/?url=/documents/features/webhooks-tagged-openAPI31.yaml"

    it("should render a Webhooks heading", () => {
      cy.visit(baseUrl)
        .get(".webhooks")
        .should("exist")
        .should("contains.text", "Webhooks")
    })

    it("should render expandable tag groups for webhooks", () => {
      cy.visit(baseUrl)
        .get(".webhooks .opblock-tag-section")
        .should("have.length.gte", 2)
    })

    it("should render the 'pets' tag group", () => {
      cy.visit(baseUrl)
        .get('.webhooks .opblock-tag[data-tag="pets"]')
        .should("exist")
        .should("contains.text", "pets")
    })

    it("should render the 'orders' tag group", () => {
      cy.visit(baseUrl)
        .get('.webhooks .opblock-tag[data-tag="orders"]')
        .should("exist")
        .should("contains.text", "orders")
    })

    it("should render untagged webhooks under 'default' tag", () => {
      cy.visit(baseUrl)
        .get('.webhooks .opblock-tag[data-tag="default"]')
        .should("exist")
        .should("contains.text", "default")
    })

    it("should render operations within tag groups", () => {
      cy.visit(baseUrl)
        .get('.webhooks .opblock-tag[data-tag="pets"]')
        .parent()
        .find(".operation-tag-content .opblock")
        .should("have.length", 2)
    })
  })

  describe("OpenAPI 3.1.x without tagged webhooks (backwards compatibility)", () => {
    const baseUrl = "/?url=/documents/features/webhooks-openAPI31.yaml"

    it("should still render webhooks when no tags are present", () => {
      cy.visit(baseUrl)
        .get(".webhooks")
        .should("exist")
        .should("contains.text", "Webhooks")
    })
  })
})
