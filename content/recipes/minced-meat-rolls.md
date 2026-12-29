---
title: Minced meat rolls
description: Soft quick dough rolled around a cheesy minced meat filling, then pan-steamed.
category: Mains
tags: [beef, cheese, pan-fried]
aliases: [minced-meat-roles]
status: needs-review
yield: { label: 4–6 portions, scalable: false }
cover: { src: minced-meat-rolls/cover.webp, alt: "Slices of pastry rolled around a minced meat filling", caption: "An example of the dish, not from this recipe", credit: "Geolina163 · CC BY-SA 4.0 · Wikimedia Commons", source: "https://commons.wikimedia.org/wiki/File:Heuriger_Zum_Renner_Rindsuppe_Fleischstrudel.jpg" }
time: { prep: "20 min", cook: "25 min", total: "50 min", rest: "15 min", note: "Mix the filling while the dough rests." }
groups:
  - name: Dough
    items:
      - { id: flour, ingredient: plain-flour, name: plain flour, quantity: 200, unit: g, note: Plus a little for rolling }
      - { id: baking-powder, ingredient: baking-powder, name: baking powder, quantity: 10, unit: g }
      - { id: salt, ingredient: salt, name: salt, quantity: 5, unit: g }
      - { id: milk, ingredient: milk, name: milk, quantity: 20, unit: ml }
      - { id: oil, ingredient: sunflower-oil, name: sunflower oil, quantity: 20, unit: ml, note: "Plus oil for the pan" }
      - { id: cream-cheese, ingredient: cream-cheese, name: cream cheese, quantity: 150, unit: g, note: "Saved as “cheasy cream”; check against the video" }
  - name: Filling
    items:
      - { id: meat, ingredient: minced-beef, name: minced meat, quantity: 300, unit: g }
      - { id: cheese, ingredient: grated-cheese, name: cheese, quantity: 150, unit: g, prep: Grated }
      - { id: onion, ingredient: onion, name: onion, quantity: 1, unit: piece, prep: Finely chopped }
      - { id: pepper, ingredient: black-pepper, name: black pepper, quantity: 3, unit: g }
      - { id: egg, ingredient: egg, name: egg, quantity: 1, unit: piece }
      - { id: parsley, ingredient: parsley, name: fresh parsley, quantity: 20, unit: g, prep: Chopped }
  - name: For the pan
    items:
      - { id: water, ingredient: water, name: water, quantity: 50, unit: ml }
steps:
  - { id: dough, uses: [flour, baking-powder, salt, milk, oil, cream-cheese], title: Make the dough, duration: 15 min rest, text: "Mix the dough ingredients by hand. Cover with foil and rest for 15 minutes. Dust with a little flour so it doesn't stick, then roll it out as shown in the video." }
  - { id: filling, uses: [meat, cheese, onion, pepper, egg, parsley], title: Fill and roll, text: "Mix all the filling ingredients. Spread the filling over the dough, roll it up and cut it into slices." }
  - { id: cook, uses: [water], title: Cook, duration: about 25 min, text: "Heat oil in a pan and add the rolls. When they have a little colour, add the water, cover the pan and cook on low heat for 20 minutes." }
  - { id: serve, title: Serve, text: Garnish and serve. }
sources:
  - { title: Saved video, url: "https://www.youtube.com/watch?v=fI2ygmdpvgA" }
issues:
  - "“Cheasy cream” is assumed to be cream cheese, and the oil type was assumed to be sunflower in the saved recipe; check both against the video."
  - The kind of minced meat and cheese is not specified.
legacyPath: main_dishes/minced_meat_roles/
---
