---
title: Hummus and pita
description: Silky hummus from ready-cooked chickpeas, with soft cold-fermented pitas baked on a steel.
category: Snacks & starters
tags: [middle-eastern, legumes, yeast-dough, overnight, food-processor, vegetarian]
status: needs-review
yield: { label: 6 pitas, amount: 6, unit: pitas, scalable: false }
cover: { src: hummus-and-pita/cover.webp, alt: "A plate of hummus with olive oil, parsley and a sprinkle of spice", caption: "An example of the dish, not from this recipe", credit: "Vyacheslav Argenberg · CC BY 4.0 · Wikimedia Commons", source: "https://commons.wikimedia.org/wiki/File:Lebanon,_Baalbek,_Lebanese_Hummus.jpg" }
time: { prep: "35 min", cook: "40–45 min", total: "5 h 15 min–25 h 20 min", rest: "4–24 h chilled", note: "Allow 3–4 min per pita. Roll the next one while the first bakes." }
groups:
  - name: Pita dough
    items:
      - { id: water, ingredient: water, name: water, quantity: 280, unit: g, prep: Heated to 40 °C }
      - { id: oil, ingredient: olive-oil, name: olive oil, quantity: 50, unit: g }
      - { id: yeast, ingredient: instant-yeast, name: instant yeast, quantity: 8, unit: g }
      - { id: sugar, ingredient: sugar, name: sugar, quantity: 15, unit: g }
      - { id: flour, ingredient: bread-flour, name: bread flour, quantity: 450, unit: g, note: Plus extra for rolling }
      - { id: salt, ingredient: salt, name: salt, quantity: 10, unit: g }
  - name: To soften the chickpeas
    items:
      - { id: chickpeas, ingredient: cooked-chickpeas, name: cooked chickpeas (drained weight), quantity: 600, unit: g }
      - { id: cooking-water, ingredient: water, name: water, quantity: 500, unit: g }
      - { id: soda, ingredient: baking-soda, name: baking soda, quantity: 4, unit: g }
  - name: To blend into the hummus
    items:
      - { id: tahini, ingredient: tahini, name: tahini, quantity: 150, unit: g }
      - { id: hummus-salt, ingredient: salt, name: salt, quantity: 10, unit: g }
      - { id: lemon, ingredient: lemon-juice, name: lemon juice, quantity: 30, unit: g }
      - { id: citric, ingredient: citric-acid, name: citric acid, quantity: 2, unit: g }
      - { id: hummus-oil, ingredient: olive-oil, name: extra virgin olive oil, quantity: 25, unit: g, note: Plus extra to serve }
      - { id: ice, ingredient: ice, name: ice cubes, quantity: 50, unit: g }
      - { id: garlic, ingredient: garlic, name: garlic, quantity: 1.5, unit: g, note: "Optional: the smallest clove you can find", optional: true }
  - name: To serve
    items:
      - { id: sumac, ingredient: sumac, name: sumac and flaky salt, note: To serve, optional: true }
steps:
  - { id: start-yeast, title: Start the yeast, duration: 10 min, text: "Heat the {{water}} to 40 °C, measured with a thermometer. Stir in the {{yeast}} and {{sugar}} and leave until foamy. No foam means the yeast is dead: start again with fresh yeast." }
  - { id: knead, uses: [oil, flour, salt], title: Mix the pita dough, duration: about 6 min, text: "Put the yeast water and the rest of the pita ingredients in a stand mixer with the dough hook. Mix on low for 2 minutes until it comes together, then on high for about 4 minutes, without overdeveloping. It's ready when smooth and a tugged piece doesn't tear." }
  - { id: divide, title: Divide and cold-ferment, duration: 4–24 h, text: "Divide into 6 pieces of about 130 g and round each into a ball (video at 1:02). Put them on a lightly oiled tray, wrap tightly and refrigerate." }
  - { id: roll, title: Roll out, text: "On a lightly floured surface, press a ball into a 10 cm circle, then roll it to about 3 mm thick and 23 cm across, keeping everything well dusted." }
  - { id: bake, title: Bake, duration: 3–4 min each, text: "Brush off excess flour and slide the pita onto a pizza steel or stone preheated to 220 °C, flipping halfway. Roll the next one while it bakes. Keep the baked pitas covered in a towel-lined basket." }
  - { id: chickpeas, uses: [chickpeas, cooking-water, soda], title: Cook the chickpeas, duration: 15 min, text: "Cook the chickpeas in the water with the baking soda until soft but not falling apart. Drain off as much liquid as possible." }
  - { id: blend, uses: [tahini, hummus-salt, lemon, citric, garlic, hummus-oil, ice], title: Blend the hummus, duration: about 4 min, text: "Process the chickpeas with the tahini, salt, lemon juice, citric acid (and garlic, if using) for 3 minutes. Stream in the olive oil with the motor running, then add ice cubes one at a time until smooth and creamy. Adjust with lemon juice, salt or oil." }
  - { id: serve, title: Serve, text: "Serve the hummus with olive oil, a sprinkle of sumac and flaky salt, and the warm pitas." }
sources:
  - { title: Saved video, url: "https://www.youtube.com/watch?v=1fiFBTW6vSc" }
adaptations:
  - "Yeast prestart at 40 °C instead of the source's 30 °C water, which suits fridge-cold dry yeast."
  - "Added a 10-minute yeast prestart in the recipe's own liquid, so you can see the yeast is alive before mixing."
  - Quantities halved from the video; ready-cooked chickpeas used instead of dried.
  - "Pita water: the source gives 265 g plus a further 15 ml; combined here into 280 g."
legacyPath: main_dishes/hummus_and_pita/
---
