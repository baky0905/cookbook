---
title: Honey and soy marinated chicken
description: Quick honey-soy-garlic chicken with oven fries, tomato salad and aioli.
category: Mains
tags: [chicken, potato, quick, weeknight, meal-kit]
status: needs-review
yield: { label: 4 portions, amount: 4, unit: portions, scalable: true }
cover: { src: honey-soya-marinated-chicken/cover.webp, alt: "Sliced soy-glazed chicken on a plate with spring onion", caption: "An example of the dish, not from this recipe", credit: "Flickr.com user 'Blue Lotus' · CC BY 2.0 · Wikimedia Commons", source: "https://commons.wikimedia.org/wiki/File:Chicken_teriyaki.jpg" }
time: { prep: "15 min", cook: "20–25 min", total: "35–40 min", rest: "15 min marinating during baking", note: "Prepare the chicken and salad while the fries bake." }
groups:
  - name: Oven fries
    items:
      - { id: potatoes, ingredient: potato, name: potatoes, quantity: 1, unit: kg }
  - name: Oil and seasoning for the meal
    items:
      - { id: oil, ingredient: olive-oil, name: olive oil, quantity: 30, unit: ml, note: "For the marinade, plus a splash for the fries, frying and salad" }
      - { id: salt, ingredient: salt, name: salt, note: To taste }
      - { id: pepper, ingredient: black-pepper, name: black pepper, note: To taste }
  - name: Chicken and marinade
    items:
      - { id: chicken, ingredient: chicken-thigh, name: chicken thigh fillets, quantity: 600, unit: g, prep: Cut into strips }
      - { id: garlic, ingredient: garlic, name: garlic, quantity: 2, unit: clove }
      - { id: soy, ingredient: soy-sauce, name: soy sauce, quantity: 50, unit: ml }
      - { id: honey, ingredient: honey, name: honey, quantity: 50, unit: g }
      - { id: sesame, ingredient: sesame-seeds, name: sesame seeds, quantity: 20, unit: g }
  - name: Salad
    items:
      - { id: salad, ingredient: salad-leaves, name: salad mix, quantity: 120, unit: g }
      - { id: tomatoes, ingredient: tomato, name: tomatoes, quantity: 4, unit: piece }
      - { id: peanuts, ingredient: peanuts, name: peanuts, quantity: 40, unit: g }
  - name: To serve
    items:
      - { id: aioli, ingredient: aioli, name: aioli, quantity: 80, unit: g }
steps:
  - { id: fries, uses: [potatoes], title: Bake the fries, duration: 20–25 min, text: "Heat the oven to 240 °C (220 °C fan). Cut the unpeeled potatoes into 1 cm fries and spread them on a tray lined with baking paper. Drizzle with olive oil, season with salt and pepper, mix and bake until golden." }
  - { id: marinade, uses: [garlic, soy, honey, sesame, oil, chicken], title: Marinate the chicken, duration: about 15 min, text: "Press or finely chop the garlic. Mix it with the soy sauce, honey, sesame seeds and the measured olive oil, then mix the chicken into the marinade and leave it while the fries bake, about 15 minutes." }
  - { id: prep, uses: [salad, tomatoes, peanuts], title: Prepare the salad, text: "Rinse the salad mix under cold water and drain. Slice the tomatoes thinly. Coarsely chop the peanuts." }
  - { id: fry, title: Fry the chicken, duration: 4–5 min, text: "When the fries have 5 minutes left, heat a splash of olive oil in a frying pan over medium-high heat. Fry the chicken with its marinade, stirring, until cooked through (white inside with no trace of pink)." }
  - { id: salad, title: Toss the salad, text: "Mix the tomato, peanuts and salad leaves. Drizzle with olive oil and season with a pinch of salt and pepper." }
  - { id: serve, uses: [aioli], title: Serve, text: "Plate the chicken, fries and salad. Pour the remaining marinade over the chicken and serve the aioli on the side." }
sources:
  - { title: HelloFresh Norway, url: "https://www.hellofresh.no/recipes/honning-og-soyamarinert-kylling-6167fddd3bf706481e16ca7b" }
issues: []
adaptations:
  - "Amounts checked against the HelloFresh source (2 portions, doubled): 600 g chicken thigh strips, 20 g sesame, 40 g peanuts, 4 tomatoes, 120 g salad."
  - "Volume measures converted to ml (15 ml and 5 ml per spoon)."
  - "Allergens (from the source): wheat, soy, gluten, mustard, egg."
legacyPath: main_dishes/honey_soya_marinated_chicken/
---
