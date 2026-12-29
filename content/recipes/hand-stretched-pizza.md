---
title: Hand-Stretched Pizza
description: New York/Neapolitan-style round pizzas with a simmered tomato and garlic sauce, two kinds of mozzarella and basil.
category: Breads & doughs
tags: [italian, cheese, yeast-dough, overnight, oven-baked, vegetarian]
status: reviewed
yield: { label: 2 pizzas, amount: 2, unit: pizzas, scalable: false }
time: { prep: "40 min", cook: "30 min", total: "9 h 10 min–27 h 10 min", rest: "45 min rising, 6–24 h chilled, then 90 min proofing", note: "Make the sauce during the final proof. Bake the two pizzas in turn." }
cover: { src: hand-stretched-pizza/cover.webp, alt: A round margherita-style pizza with fresh mozzarella and basil on a wire rack, credit: Brian Lagerstrom (video still), source: "https://www.youtube.com/watch?v=QZksuLWRYOY" }
groups:
  - name: Dough
    items:
      - { id: water, ingredient: water, name: water, quantity: 245, unit: g, prep: Heated to 40 °C }
      - { id: dough-oil, ingredient: olive-oil, name: olive oil, quantity: 20, unit: g }
      - { id: yeast, ingredient: instant-yeast, name: instant yeast, quantity: 4, unit: g }
      - { id: sugar, ingredient: sugar, name: sugar, quantity: 7, unit: g }
      - { id: flour, ingredient: plain-flour, name: plain flour, quantity: 375, unit: g, note: "All-purpose, about 11.7% protein" }
      - { id: salt, ingredient: salt, name: salt, quantity: 9, unit: g }
  - name: Tomato sauce
    items:
      - { id: tomatoes, ingredient: crushed-tomatoes, name: canned crushed tomatoes, quantity: 800, unit: g, note: Blend half and stir in the other half }
      - { id: paste, ingredient: tomato-paste, name: tomato paste, quantity: 25, unit: g }
      - { id: sauce-salt, ingredient: salt, name: salt, quantity: 3, unit: g }
      - { id: sauce-sugar, ingredient: sugar, name: sugar, quantity: 5, unit: g }
      - { id: oregano, ingredient: dried-oregano, name: dried oregano, quantity: 0.25, unit: g, spoon: "¼ teaspoon" }
      - { id: sauce-basil, ingredient: dried-basil, name: dried basil, quantity: 0.25, unit: g, spoon: "¼ teaspoon" }
      - { id: sauce-oil, ingredient: olive-oil, name: olive oil, quantity: 10, unit: g }
      - { id: garlic, ingredient: garlic, name: garlic, quantity: 1, unit: clove, prep: Minced }
  - name: For shaping and sliding
    items:
      - { id: dust-flour, ingredient: plain-flour, name: flour, note: For dusting }
      - { id: semolina, ingredient: semolina, name: semolina, note: For the peel }
  - name: Toppings
    items:
      - { id: mozzarella, ingredient: mozzarella, name: full-fat mozzarella, prep: Shredded }
      - { id: basil, ingredient: basil, name: fresh basil leaves }
      - { id: fresh-mozzarella, ingredient: fresh-mozzarella, name: whole-milk fresh mozzarella, prep: Torn }
      - { id: oil, ingredient: olive-oil, name: olive oil, note: For drizzling }
      - { id: flaky-salt, ingredient: flaky-salt, name: flaky salt }
steps:
  - { id: start-yeast, title: Start the yeast, duration: 10 min, text: "Heat the {{water}} to 40 °C, measured with a thermometer. Stir in the {{yeast}} and {{sugar}} and leave until foamy. Look for bubbles on the surface before mixing the dough." }
  - { id: mix, title: Mix the dough, duration: 7 min, text: "Add the {{dough-oil}}, {{flour}} and {{salt}} to the yeast water in a stand mixer with a dough hook. Mix 3 minutes on low, then about 4 minutes on medium-high, until the dough pulls away from the side of the bowl. No mixer: pulse for 5 seconds in a food processor, or stir with a spoon and finish with a wet hand." }
  - { id: ferment, title: Fold and chill, duration: "45 min, then 6–24 h cold", text: "Cover the dough in an oiled bowl. For machine-mixed dough, rest for 45 minutes at room temperature, then do 4–5 stretch-and-folds followed by 5–6 slap-and-folds (video at 2:12). For hand-mixed dough, rest for 30 minutes, fold once around the bowl (video at 2:46), rest for 15 minutes and repeat the folds. After either method, cover and refrigerate for 6–24 hours." }
  - { id: divide, title: Divide and proof, duration: 90 min, text: "Turn the cold dough onto a floured surface ({{dust-flour}}), divide into two equal pieces and shape into balls (video at 9:44). Put them on a floured tray, cover and let rise at room temperature for 90 minutes. Meanwhile heat the oven to 287 °C with a pizza stone or steel inside." }
  - { id: sauce, title: Make the sauce, duration: about 15 min, text: "While the dough rises, use an immersion blender to blend 400 g of the {{tomatoes}} with the {{paste}}, {{sauce-salt}}, {{sauce-sugar}}, {{oregano}} and {{sauce-basil}} until smooth. Stir in the remaining 400 g of crushed tomatoes with a spoon. Heat the {{sauce-oil}} in a frying pan over medium-high heat and cook the {{garlic}} until it starts to colour. Add the sauce, turn the heat to medium and simmer 15 minutes to reduce." }
  - { id: stretch, title: Stretch, text: "After the 90-minute rise, lightly flour the counter and one dough ball. Keep the second ball covered until the first pizza has baked. Press it out with your fingertips into an 18–20 cm circle with a raised rim, then stretch it further (video at 10:14). Dust a pizza peel or tray with {{semolina}} and lay the dough on it." }
  - { id: top, title: Top, text: "Spread a thin layer of sauce, leaving a small border for the crust. Sprinkle lightly with {{mozzarella}}, add {{basil}} and {{fresh-mozzarella}}, then drizzle with {{oil}} and sprinkle with {{flaky-salt}}." }
  - { id: bake, title: Bake, duration: 7–8 min per pizza, text: "Slide onto the hot stone or steel and bake. A sheet tray works too, but watch that the bottom doesn't burn. Repeat with the second ball." }
sources:
  - { title: "1 DOUGH 3 PIZZAS · Brian Lagerstrom (YouTube)", url: "https://www.youtube.com/watch?v=QZksuLWRYOY" }
issues:
  - "The source gives no amounts for the cheeses, basil or finishing oil."
  - "Each pizza only needs a thin layer of sauce, so there will be sauce left over."
adaptations:
  - "Yeast prestart at 40 °C instead of the source's 30 °C water, which suits fridge-cold dry yeast."
  - "Added a 10-minute yeast prestart in the recipe's own liquid, so you can see the yeast is alive before mixing."
  - "Converted to metric: the source's own gram figures; dough circle to 18–20 cm; oven given as the source's 287 °C."
  - "Method rewritten in my own words from the video description."
  - "Same dough as the pizza rossa and skillet pan pizza. Each recipe uses one full batch."
---

This recipe uses the same dough as [Pizza Rossa](../pizza-rossa/) and [Skillet Pan Pizza](../skillet-pan-pizza/). One batch makes one sheet pizza, one skillet pizza or two hand-stretched pizzas.
