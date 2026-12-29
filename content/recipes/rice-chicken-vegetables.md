---
title: Rice with chicken and vegetables
description: Oven-baked rice with potatoes and vegetables, topped with paprika-marinated chicken drumsticks.
category: Mains
tags: [chicken, rice, oven-baked]
status: needs-review
yield: { label: 4 portions, amount: 4, unit: portions, scalable: false }
cover: { src: rice-chicken-vegetables/cover.webp, alt: "Rice with chicken and vegetables in a pan, with a plateful beside it", caption: "An example of the dish, not from this recipe", credit: "Len Rizzi (Photographer) · Public domain · Wikimedia Commons", source: "https://commons.wikimedia.org/wiki/File:Chicken_and_rice_casserole.jpg" }
time: { prep: "15 min", cook: "40–45 min", total: "1 h 25–30 min", rest: "30 min marinating", note: "Skip the marinade wait to serve in about 1 h. Brown the chicken while the rice bakes." }
groups:
  - name: Chicken and marinade
    items:
      - { id: chicken, ingredient: chicken-drumsticks, name: chicken drumsticks, quantity: 2, max: 6, unit: piece, note: Depending on their size and the dish }
      - { id: oil, ingredient: olive-oil, name: olive oil, quantity: 30, max: 45, unit: ml, note: Plus extra for frying }
      - { id: salt, ingredient: salt, name: salt, quantity: 12, unit: g }
      - { id: vegeta, ingredient: vegeta, name: Vegeta seasoning, quantity: 4, unit: g, optional: true, spoon: "1 teaspoon" }
      - { id: paprika, ingredient: sweet-paprika, name: sweet paprika, quantity: 2, max: 5, unit: g, spoon: "1–2 teaspoons" }
      - { id: pepper, ingredient: black-pepper, name: black pepper, quantity: 1, unit: g, spoon: "½ teaspoon" }
      - { id: extras, ingredient: chicken-seasoning, name: "garlic powder, chicken seasoning or turmeric", note: If you like, optional: true }
  - name: Rice and vegetables
    items:
      - { id: rice, ingredient: long-grain-rice, name: long-grain rice, quantity: 200, unit: g }
      - { id: potatoes, ingredient: potato, name: small potatoes, quantity: 3, unit: piece }
      - { id: vegetables, ingredient: frozen-mixed-vegetables, name: frozen mixed vegetables or peas, quantity: 150, unit: g }
      - { id: onion, ingredient: red-onion, name: small red onion, quantity: 1, unit: piece }
      - { id: garlic, ingredient: garlic, name: garlic, quantity: 2, max: 3, unit: clove }
      - { id: water, ingredient: water, name: water, quantity: 500, unit: ml }
  - name: To finish
    items:
      - { id: cream, ingredient: cooking-cream, name: cooking cream, quantity: 200, unit: ml, optional: true }
steps:
  - { id: marinate, uses: [chicken, oil, salt, vegeta, paprika, pepper], title: Marinate the chicken, duration: 30 min, text: "Mix the salt, pepper, Vegeta, paprika, oil and any extra spices in a bowl. Rub the marinade well into each drumstick. Cover and refrigerate for at least 30 minutes (or use straight away if you're in a hurry)." }
  - { id: dish, uses: [rice], title: Prepare the rice, text: "Heat the oven to 200 °C (top and bottom heat). Rinse and drain the rice and put it in a medium ovenproof dish of about 33 × 23 cm (double everything for a large oven tray)." }
  - { id: vegetables, uses: [onion, potatoes, garlic, vegetables], title: Add the vegetables, text: "Peel the onion and potatoes. Cut the potatoes into cubes and the onion into small cubes, and chop the garlic finely. Add them with the frozen vegetables to the rice." }
  - { id: bake, uses: [water], title: Bake the rice, duration: about 20 min, text: "Add the water, season a little more and mix. Bake until the water has reduced by half." }
  - { id: brown, title: Brown the chicken, duration: 10–14 min, text: "Meanwhile, heat oil in a large pan and fry the drumsticks over medium heat for 5–7 minutes per side to colour them; they don't need to be cooked through. Arrange them on top of the rice when it has absorbed most of the water." }
  - { id: finish, title: Bake together, duration: 15–20 min, text: "Bake until all the water has evaporated. Check that the potatoes are soft and the chicken is cooked through." }
  - { id: cream, uses: [cream], title: Add cream (optional), duration: 5 min, text: "For extra-creamy rice, pour cream over everything and bake 5 minutes more. Serve with a green salad and white bread." }
sources:
  - { title: Hanuma kocht, url: "https://www.hanumakocht.at/2015/02/13/saftiger-gem%C3%BCsereis-mit-gebratenen-h%C3%BChnchenschenkeln-pirjan-sa-piletinom/" }
  - { title: Saved video, url: "https://www.youtube.com/watch?v=5mGl0hCjoJY" }
issues:
  - "The source's method also mentions a white onion, which is not in its ingredient list; it is left out here."
adaptations:
  - "Cream from “1 glass” to 200 ml (a 2 dl glass)."
  - "Small dry amounts converted from ml to grams using each ingredient's own weight, with spoon hints where useful."
  - "Volume measures converted to ml (15 ml and 5 ml per spoon)."
  - "The source's “vegetables” in the marinade step is a translation slip for Vegeta seasoning."
legacyPath: main_dishes/rice_chicken_vegetables/
---
