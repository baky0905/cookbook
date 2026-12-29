---
title: Mustard sauce
description: Béchamel-based mustard sauce for chicken, fish or toasted sandwiches; an easier alternative to the hollandaise version.
category: Sauces & dips
tags: [french, vegetarian]
status: needs-review
yield: { label: about 300 ml, amount: 300, unit: ml, scalable: true }
cover: { src: mustard-sauce/cover.webp, alt: "Fried fish and boiled potatoes in a creamy mustard sauce", caption: "An example of the dish, not from this recipe", credit: "Gerda Arendt · CC BY-SA 4.0 · Wikimedia Commons", source: "https://commons.wikimedia.org/wiki/File:Fried_fish_in_mustard_sauce,_Walsdorf.jpg" }
time: { prep: "5 min", cook: "15 min", total: "30–40 min", rest: "10–20 min cooling the roux", note: "Heat the milk as the roux cools." }
groups:
  - name: Roux
    items:
      - { id: butter, ingredient: butter, name: butter, quantity: 15, unit: g }
      - { id: flour, ingredient: plain-flour, name: plain flour, quantity: 15, unit: g }
  - name: Infused milk
    items:
      - { id: milk, ingredient: milk, name: milk, quantity: 250, unit: ml }
      - { id: shallot, ingredient: shallot, name: small shallot, quantity: 1, unit: piece }
      - { id: cloves, ingredient: whole-cloves, name: whole cloves, quantity: 2, unit: piece }
      - { id: bay, ingredient: bay-leaf, name: bay leaf, quantity: 1, unit: piece, scalable: false }
      - { id: thyme, ingredient: thyme, name: fresh thyme, quantity: 1, unit: sprig }
      - { id: salt, ingredient: salt, name: salt, note: To taste }
      - { id: pepper, ingredient: black-pepper, name: black pepper, note: To taste }
  - name: To finish
    items:
      - { id: cream, ingredient: cooking-cream, name: cream, quantity: 45, max: 60, unit: ml, note: Plus extra to adjust }
      - { id: vinegar, ingredient: white-vinegar, name: white vinegar, quantity: 5, unit: ml }
      - { id: grain-mustard, ingredient: wholegrain-mustard, name: wholegrain mustard, quantity: 15, unit: g, spoon: "1 tablespoon" }
      - { id: dijon, ingredient: dijon-mustard, name: Dijon mustard, quantity: 15, unit: g, note: At the end, optional: true, spoon: "1 tablespoon" }
steps:
  - { id: roux, uses: [butter, flour], title: Make the roux, duration: 2 min, text: "Melt the butter in a pan, reduce the heat and stir in the flour to make a paste; cook for 2 minutes. Turn off the heat and let it cool completely (the fridge helps)." }
  - { id: infuse, uses: [milk, shallot, cloves, bay, thyme], title: Infuse the milk, text: "Halve the shallot and push a clove into each half. Put the milk in a pan with the shallot, thyme, bay leaf, salt and pepper and bring to a simmer over medium heat. Take off the heat and strain half the milk into the pan with the roux." }
  - id: thicken
    uses: [cream, vinegar, grain-mustard, dijon]
    title: Thicken and finish
    duration: 1–2 min after boiling
    text: |-
      Off the heat, whisk until smooth, then whisk in the rest of the milk. Thicken over medium-low heat, whisking constantly. After it comes to a light boil, keep whisking for a minute or two, then reduce the heat to very low and stir in the cream.
      Stir in the vinegar and wholegrain mustard; from now on the sauce must not boil. Adjust the consistency with more cream, and add Dijon mustard for a yellower colour and stronger mustard flavour.
sources:
  - { title: The French Cooking Academy, url: "https://www.thefrenchcookingacademy.com/recipes/mustard-sauce" }
  - { title: Saved video, url: "https://www.youtube.com/watch?v=WdSzne_T9Uo" }
issues: []
adaptations:
  - "Yield estimated from the amounts; the source doesn't state it."
  - "Small dry amounts converted from ml to grams using each ingredient's own weight, with spoon hints where useful."
  - "Volume measures converted to ml (15 ml and 5 ml per spoon)."
legacyPath: sauces/mustard_sauce/
---
