---
title: Pasta carbonara
description: Spaghetti with crisp bacon, egg yolks, parmesan and pecorino.
category: Mains
tags: [italian, pasta, pork, quick, weeknight]
status: needs-review
yield: { label: 2 portions, amount: 2, unit: portions, scalable: true }
cover: { src: pasta-carbonara/cover.webp, alt: "Spaghetti carbonara with bacon and black pepper on a dark plate", caption: "An example of the dish, not from this recipe", credit: "Javier Somoza · CC BY-SA 4.0 · Wikimedia Commons", source: "https://commons.wikimedia.org/wiki/File:Espaguetis_carbonara.jpg" }
time: { prep: "10 min", cook: "15 min", total: "20 min", note: "Render the bacon while the spaghetti cooks." }
groups:
  - name: Pasta and reserved cooking water
    items:
      - { id: spaghetti, ingredient: spaghetti, name: spaghetti, quantity: 340, unit: g }
      - { id: salt, ingredient: salt, name: salt, note: For the pasta water }
      - { id: deglaze, ingredient: water, name: pasta water, quantity: 300, unit: ml, note: For the bacon pan }
      - { id: egg-water, ingredient: water, name: pasta water, quantity: 100, unit: ml, note: For the egg mixture }
      - { id: pasta-water, ingredient: water, name: pasta water, quantity: 100, unit: ml, note: For finishing the pasta }
  - name: For the pan
    items:
      - { id: oil, ingredient: olive-oil, name: olive oil, note: A little }
      - { id: bacon, ingredient: thick-cut-bacon, name: very thick-cut bacon, quantity: 225, unit: g, prep: Diced into small batons }
      - { id: pepper, ingredient: black-pepper, name: ground black pepper, quantity: 2, unit: g, note: Plus extra to serve }
  - name: Egg and cheese mixture
    items:
      - { id: eggs, ingredient: egg, name: whole egg, quantity: 1, unit: piece }
      - { id: yolks, ingredient: egg, name: egg yolks, quantity: 3, unit: piece, note: Save the whites for another dish }
      - { id: parmesan, ingredient: parmesan, name: aged parmesan, quantity: 50, unit: g, prep: Finely shredded, note: Plus extra to serve }
      - { id: pecorino, ingredient: pecorino, name: pecorino romano, quantity: 50, unit: g, prep: Finely shredded }
steps:
  - { id: pasta, uses: [spaghetti], title: Cook the pasta, duration: about 8 min, text: "Bring water to a boil (a 30 cm sauté pan boils faster), salt it and add the spaghetti. Simmer on high until it still has a little crunch in the middle." }
  - { id: bacon, uses: [bacon], title: Render the bacon, duration: about 8 min, text: "Heat a large heavy pot over low heat. Add a little olive oil and the bacon and let it render and brown, stirring occasionally." }
  - { id: eggs, uses: [parmesan, pecorino], title: Mix eggs and cheese, text: "In a separate bowl, mix the cheeses with {{eggs}} and {{yolks}}." }
  - id: pepper
    uses: [pepper]
    title: Bloom the pepper
    text: |-
      When the bacon is golden, lift it out and reduce the heat to medium-low; return any bacon fat to the pot and add the black pepper. Fry the pepper, scraping up the browned bits with a wooden spoon.
      Ladle {{deglaze}} into the bacon pot to deglaze. Transfer the spaghetti to the bacon pot. Keep the cooking water for the next step.
  - id: finish
    title: Finish the sauce
    duration: about 90 sec
    text: |-
      Stir {{egg-water}} into the egg and cheese mixture. Add {{pasta-water}} to the spaghetti and simmer in the shallow water for about 90 seconds, until al dente.
      Take off the heat and stir in the bacon. Add the egg and cheese mixture and stir very well until the cheese melts. If needed, return to low heat, stirring constantly, until the sauce is velvety; don't overheat or it turns gloppy.
      Top with a pinch of parmesan and black pepper and serve.
sources:
  - { title: Saved video, url: "https://www.youtube.com/watch?v=4nAfxzE02Gw", timestamp: 346s }
issues: []
legacyPath: main_dishes/pasta_carbonara/
---
