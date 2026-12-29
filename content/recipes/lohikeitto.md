---
title: Salmon and Dill Soup
originalName: { name: Lohikeitto, lang: fi }
description: A lighter take on Finnish salmon soup. Leeks, potatoes and allspice in a herb-infused broth, a little cream, and salmon gently poached until just cooked through.
category: Soups & stews
tags: [finnish, fish, potato, one-pot, weeknight]
status: cooked
yield: { label: 4 portions, amount: 4, unit: portions, scalable: true }
cover: { src: lohikeitto/cover.webp, alt: "A bowl of creamy salmon soup with dill", caption: "An example of the dish, not from this recipe", credit: "Marty B · CC BY-SA 2.0 · Wikimedia Commons", source: "https://commons.wikimedia.org/wiki/File:Salmon_soup_at_L%C3%B6yly,_Helsinki_(52890138067).jpg" }
time: { prep: "25 min", cook: "40 min", total: "1 h 5 min", note: "Salt the salmon first so it firms up while the broth cooks." }
groups:
  - name: Salmon
    items:
      - { id: salmon, ingredient: salmon, name: skinless salmon, quantity: 450, unit: g, prep: In 4 cm pieces }
      - { id: salmon-salt, ingredient: salt, name: salt, quantity: 5, unit: g, note: 1% of the salmon's weight }
  - name: Base
    items:
      - { id: butter, ingredient: butter, name: butter, quantity: 20, unit: g }
      - { id: leeks, ingredient: leek, name: small leeks, quantity: 2, unit: piece, prep: "White and light green parts thinly sliced and rinsed well; keep the dark green tops, rinsed" }
      - { id: fennel, ingredient: fennel, name: fennel bulb, quantity: 100, unit: g, note: No more than this or it takes over, prep: "Thinly sliced; keep the stalks", optional: true }
      - { id: wine, ingredient: white-wine, name: dry white wine, quantity: 100, unit: ml, optional: true }
  - name: Broth and aromatics
    items:
      - { id: water, ingredient: water, name: water, quantity: 1.2, unit: l }
      - { id: fond, ingredient: chicken-stock, name: chicken fond (gel stock pot), quantity: 1, unit: package, scalable: false, note: "Never beef: it overpowers the salmon" }
      - { id: trimmings, ingredient: dill, name: "leek tops, fennel stalks and dill stems", prep: Tied together with kitchen string, note: "From the leeks, fennel (if using) and dill below" }
      - { id: bay, ingredient: bay-leaf, name: bay leaf, quantity: 1, unit: piece, scalable: false }
      - { id: allspice, ingredient: allspice, name: ground allspice, quantity: 0.5, unit: g, spoon: ¼ teaspoon }
      - { id: fish-sauce, ingredient: fish-sauce, name: fish sauce, quantity: 3, max: 5, unit: ml, optional: true, note: "Adds a fish-stock depth without tasting fishy. Or use 2.5 ml Worcestershire sauce" }
  - name: Vegetables to simmer
    items:
      - { id: potatoes, ingredient: potato, name: firm potatoes, quantity: 450, unit: g, prep: In 2 cm cubes, note: "Folva, Asterix or Innova, so the cubes hold their shape (Yukon Gold outside Norway)" }
      - { id: carrots, ingredient: carrot, name: carrots, quantity: 180, unit: g, prep: Sliced 6 mm thick, note: About 3 small }
  - name: To finish
    items:
      - { id: cream, ingredient: heavy-cream, name: heavy cream, quantity: 100, unit: ml }
      - { id: dill, ingredient: dill, name: fresh dill, quantity: 20, unit: g, prep: Fronds finely chopped; stems for the broth }
      - { id: lemon, ingredient: lemon-juice, name: lemon juice, quantity: 5, unit: ml }
      - { id: salt, ingredient: salt, name: salt, note: "To taste; the fond is already salty" }
      - { id: pepper, ingredient: black-pepper, name: black pepper, note: To taste }
steps:
  - { id: salt-salmon, title: Salt the salmon, text: "Toss the {{salmon}} with the {{salmon-salt}} and keep it in the fridge until the poaching step. It firms the pieces so they stay whole. Don't rinse it off." }
  - { id: base, title: Soften the base, duration: 8–10 min, text: "Melt the {{butter}} over medium-low heat and cook the {{leeks}} and {{fennel}} gently, without browning, until soft and sweet. If using the {{wine}}, add it and let it bubble away for about 2 minutes." }
  - { id: simmer, title: Simmer the broth and vegetables, duration: 12–15 min, text: "Add the {{water}}, {{fond}}, {{trimmings}}, {{bay}}, {{allspice}} and {{fish-sauce}}, then the {{potatoes}} and {{carrots}}. Bring to a simmer, then simmer gently, not a rolling boil, until a knife slides into the potatoes with no resistance but the cubes keep their shape." }
  - { id: aromatics, title: Remove the aromatics, text: "Lift out the bundle of trimmings and the bay leaf." }
  - { id: cream, title: Add the cream, text: "Stir in the {{cream}} and bring the soup just back to a simmer. Don't let it boil hard." }
  - { id: poach, title: Poach the salmon, duration: about 10 min, text: "Slide in the salmon, spreading the pieces out so they are all under the liquid. Cover and keep the pot on the lowest heat so the soup stays just below a simmer, with no bubbles. Poach for about 10 minutes, until the centre of the thickest piece reads 63 °C. If it's not there yet, give it 2 more minutes and check again." }
  - { id: finish, title: Finish and serve, text: "Gently stir in half the {{dill}} and the {{lemon}}, moving the spoon along the side of the pot so the salmon stays whole. Taste, then season with {{salt}} and {{pepper}}. Serve with the rest of the dill on top." }
sources:
  - { title: Saved video, url: "https://www.youtube.com/watch?v=MvwZ8x-k8Uk" }
  - { title: The Cooking Guy, url: "https://www.thecookingguy.com/cookbook/2016/10/12/salmon-soup-finland-finlandia-butter-recipe" }
issues: []
adaptations:
  - "Reworked on 2026-10-28 into a lighter version: cream halved to 100 ml with lemon to finish; chicken fond infused with leek, fennel and dill trimmings instead of fish stock; allspice and bay leaf added (traditional in lohikeitto); salmon salted first and poached off the heat to 50 °C; fennel, white wine and fish sauce optional."
  - "Adjusted on 2026-10-29 after cooking it: fennel capped at 100 g, lemon juice cut to 5 ml, Worcestershire added as an alternative to fish sauce, salmon in 4 cm pieces poached about 10 minutes to 63 °C instead of off the heat to 50 °C."
  - "The previous version is in git history (commit b81a741)."
legacyPath: main_dishes/lohikeitto/
---

**To elevate:** a little salmon roe on each bowl, and dark rye bread with salted butter on the side.
