---
title: Skillet Pan Pizza
description: Thick, crisp-bottomed pan pizza baked in a cast-iron skillet with a quick cooked tomato sauce.
category: Breads & doughs
tags: [american, cheese, yeast-dough, overnight, oven-baked]
status: reviewed
yield: { label: "1 pizza (30 cm skillet)", amount: 1, unit: pizzas, scalable: false }
time: { prep: "30 min", cook: "35–40 min", total: "9 h 10 min–27 h 15 min", rest: "45 min rising, 6–24 h chilled, then 90 min proofing", note: "Make the sauce during the final proof." }
cover: { src: skillet-pan-pizza/cover.webp, alt: A thick pan pizza with pepperoni and pepperoncini and a charred crust on a metal tray, credit: Brian Lagerstrom (video still), source: "https://www.youtube.com/watch?v=QZksuLWRYOY" }
groups:
  - name: Dough
    items:
      - { id: water, ingredient: water, name: water, quantity: 245, unit: g, prep: Heated to 40 °C }
      - { id: dough-oil, ingredient: olive-oil, name: olive oil, quantity: 20, unit: g }
      - { id: yeast, ingredient: instant-yeast, name: instant yeast, quantity: 4, unit: g }
      - { id: sugar, ingredient: sugar, name: sugar, quantity: 7, unit: g }
      - { id: flour, ingredient: plain-flour, name: plain flour, quantity: 375, unit: g, note: "All-purpose, about 11.7% protein" }
      - { id: salt, ingredient: salt, name: salt, quantity: 9, unit: g }
  - name: Pan
    items:
      - { id: pan-oil, ingredient: olive-oil, name: olive oil, note: "Enough to coat the base and sides generously" }
  - name: Sauce
    items:
      - { id: tomatoes, ingredient: crushed-tomatoes, name: canned crushed tomatoes, quantity: 800, unit: g, note: Blend half and stir in the other half }
      - { id: paste, ingredient: tomato-paste, name: tomato paste, quantity: 25, unit: g }
      - { id: sauce-salt, ingredient: salt, name: salt, quantity: 3, unit: g }
      - { id: sauce-sugar, ingredient: sugar, name: sugar, quantity: 5, unit: g }
      - { id: oregano, ingredient: dried-oregano, name: dried oregano, quantity: 0.25, unit: g, spoon: "¼ teaspoon" }
      - { id: basil, ingredient: dried-basil, name: dried basil, quantity: 0.25, unit: g, spoon: "¼ teaspoon" }
      - { id: sauce-oil, ingredient: olive-oil, name: olive oil, quantity: 10, unit: g }
      - { id: garlic, ingredient: garlic, name: garlic, quantity: 1, unit: clove, prep: Minced }
  - name: Topping
    items:
      - { id: mozzarella, ingredient: mozzarella, name: full-fat mozzarella, prep: Shredded }
      - { id: pepperoni, ingredient: pepperoni, name: pepperoni, optional: true }
      - { id: pepperoncini, ingredient: pepperoncini, name: pepperoncini, optional: true }
      - { id: fresh-mozzarella, ingredient: fresh-mozzarella, name: fresh mozzarella, optional: true }
      - { id: parmesan, ingredient: parmesan, name: parmesan, optional: true }
steps:
  - { id: start-yeast, title: Start the yeast, duration: 10 min, text: "Heat the {{water}} to 40 °C, measured with a thermometer. Stir in the {{yeast}} and {{sugar}} and leave until foamy. Look for bubbles on the surface before mixing the dough." }
  - { id: mix, title: Mix the dough, duration: 7 min, text: "Add the {{dough-oil}}, {{flour}} and {{salt}} to the yeast water in a stand mixer with a dough hook. Mix 3 minutes on low, then about 4 minutes on medium-high, until the dough pulls away from the side of the bowl. No mixer: pulse for 5 seconds in a food processor, or stir with a spoon and finish with a wet hand." }
  - { id: ferment, title: Fold and chill, duration: "45 min, then 6–24 h cold", text: "Cover the dough in an oiled bowl. For machine-mixed dough, rest for 45 minutes at room temperature, then do 4–5 stretch-and-folds followed by 5–6 slap-and-folds (video at 2:12). For hand-mixed dough, rest for 30 minutes, fold once around the bowl (video at 2:46), rest for 15 minutes and repeat the folds. After either method, cover and refrigerate for 6–24 hours." }
  - { id: pan, title: Pan the dough, duration: 90 min, text: "Oil a well-seasoned 30 cm cast-iron skillet with the {{pan-oil}}. Flip the cold dough into it and push it out to fill the pan. Cover and let rise for 90 minutes at room temperature. Make the sauce during this rise and preheat the oven to 287 °C before topping." }
  - { id: sauce, title: Make the sauce, duration: about 15 min, text: "While the dough rises, use an immersion blender to blend 400 g of the {{tomatoes}} with the {{paste}}, {{sauce-salt}}, {{sauce-sugar}}, {{oregano}} and {{basil}} until smooth. Stir in the remaining 400 g of crushed tomatoes with a spoon. Heat the {{sauce-oil}} in a frying pan over medium-high heat and cook the {{garlic}} until it starts to colour. Add the sauce, turn the heat to medium and simmer 15 minutes to reduce." }
  - { id: top, title: Top, text: "Once the dough has risen and the oven is hot, spread about 80 ml of the sauce over the dough. Scatter with the {{mozzarella}} and your toppings. The source uses {{pepperoni}}, {{pepperoncini}}, {{fresh-mozzarella}} and {{parmesan}}." }
  - { id: bake, title: Bake, duration: 18–20 min, text: "Bake in the hot oven. If the bottom needs more colour, set the skillet on a stovetop burner for 2–3 minutes more." }
sources:
  - { title: "1 DOUGH 3 PIZZAS · Brian Lagerstrom (YouTube)", url: "https://www.youtube.com/watch?v=QZksuLWRYOY" }
issues:
  - "The source gives no amounts for mozzarella or toppings."
  - "The sauce makes more than one skillet pizza needs."
adaptations:
  - "Small dry amounts converted from ml to grams using each ingredient's own weight, with spoon hints where useful."
  - "Yeast prestart at 40 °C instead of the source's 30 °C water, which suits fridge-cold dry yeast."
  - "Added a 10-minute yeast prestart in the recipe's own liquid, so you can see the yeast is alive before mixing."
  - "Converted to metric: the source's own gram figures, other volumes to ml (5 ml per spoon); skillet size to 30 cm; oven given as the source's 287 °C."
  - "Method rewritten in my own words from the video description."
  - "Same dough as the pizza rossa and hand-stretched pizza. Each recipe uses one full batch."
---

This recipe uses the same dough as [Pizza Rossa](../pizza-rossa/) and [Hand-Stretched Pizza](../hand-stretched-pizza/). One batch makes one sheet pizza, one skillet pizza or two hand-stretched pizzas.
