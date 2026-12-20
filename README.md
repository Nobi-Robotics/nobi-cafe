# Nobi Café ノビカフェ

<p align="center">
  <img src="previews/welcome.jpg" alt="Nobi Café title screen: Cubby the robot waves beside a strawberry shortcake and a matcha latte" width="100%">
</p>

A cozy Japanese-style 3D café game starring **Cubby**, made with Three.js by Nobi Robotics.

Cubby runs a tiny robot café. Take orders, squeeze each treat *just right*, drive gently so the drinks don't slosh, and make every guest's day a little softer.

**Two maps**, picked on the title screen (📍) or from the night shop:
- **Hoshizora, Japan:** a seaside kissaten with sakura, a local train, a torii and the sea. Menu: matcha latte, shortcake, taiyaki, purin…
- **Gulabi Gali, India:** a pink-city chai corner with jharokha arches, marigold torans, rangoli, diyas, auto-rickshaws, a chai cart, a sleepy cow, kites, a chhatri and a distant fort. Menu: masala chai in kulhads, mango lassi, samosa, filter coffee, jalebi, nimbu soda, vada pav, gulab jamun, kulfi and a mini thali.
  - **Regulars:** Bholu the elephant postman, Chikki, Dadi, and Mithu & Meena.
  - **Story week:** it ends with Diwali Night.
  - **Music:** tanpura, tabla and santoor.

Coins, upgrades, decor and Cubby's outfits carry over between maps. Each map has its own menu, regulars and story days.

## Screenshots

| Hoshizora, Japan | Gulabi Gali, India |
|:---:|:---:|
| <img src="previews/japan.jpg" alt="The seaside café in Hoshizora, surrounded by sakura, with guests waiting to order"> | <img src="previews/india.jpg" alt="The pink chai café in Gulabi Gali at dusk, with an auto-rickshaw and a rangoli outside"> |

<p align="center">
  <img src="previews/panda.png" alt="Panda the chef behind the counter with four finished orders" width="80%"><br>
  <em>Panda’s kitchen</em>
</p>

## Play
- **Quickest:** double-click `Play Nobi Cafe.html`. It's a single file and works offline in any modern browser.
- **Develop:**
  ```
  npm install
  npm run dev      # live dev server (open the URL it prints; add --host to try it on your phone)
  npm run build    # production build in dist/
  npm run build:single   # one-file build in dist-single/index.html
  ```

## How to play
Tap the **green action button** or press **E** for the suggested next step. You can also choose a different guest, item or table directly.

1. **Take an order** by tapping a guest’s **!**. You can take more orders while Panda cooks.
2. **Pick it up** when a number appears on the guest’s bubble. Tap the bubble or the matching coaster. Hold **Squeeze** and release in green. An early release lets you try again immediately. Too much pressure damages the order.
3. **Serve** by tapping a green checkmark or the matching table. Drive gently with drinks. Dashing and sharp turns can spill them.
4. **Clear dishes** by tapping a dirty table and then the blue bin. Aura helps from Day 3.
5. **Extras:**
   - ✍️ latte art on matcha lattes;
   - 📸 selfies, which go into your café scrapbook;
   - tap Neko the cat or Dot for a little hello.

A stamp card fills as happy guests leave. Earn **¥15** for every three happy guests in the same day. Guest patience and the café clock pause during squeezing and latte art.

## Controls
- **Phone:** tap to move and act, drag to pan, pinch to zoom.
- **Desktop:** click to move and act. E takes the suggested action, Space squeezes, Esc cancels a pickup, F toggles dash and the mouse wheel zooms.

## What's in the game
- **The first week, with a story beat each day:**
  1. Opening Day
  2. A Regular Appears (Mochi)
  3. Aura Joins (auto-bussing, Usagi-chan)
  4. Kairo the Charm (combos)
  5. Rainy Season (Grandma Tanuki)
  6. VibeBot's First Shift (barista + DJ, Pen & Gwin)
  7. Hanami Festival (Pixo, petal storm)

  After that, endless spring days.
- **Menu:** 13 items, from matcha latte and strawberry milk to the Panda parfait.
- **Night shop:** menu items, upgrades (4th table, window seat, zippy wheels, bigger pocket, grip assist, big oven, cushions), decor (plants, sakura garland, lanterns, rug, plushie shelf, record player, fairy lights) and Cubby styles (apron, beret, scarf, flower crown, bow).
- **Regulars:** each has friendship hearts, two letters and a gift.
- **Saving:** the game saves automatically in the browser's local storage, and so does the photo album.

## Code map
- `src/main.ts`: renderer, camera, input and selfie capture.
- `src/lens.ts` handles depth of field, contact shading, glow and color grading.
- `src/interior.ts`, `src/materials.ts` and `src/welcome.ts` build the décor, procedural finishes and animated opening shot.
- `src/world.ts`: the diorama (café, street, train, shrine, sea, sky, weather, decor) and the navigation grids.
- `src/chars.ts` builds Cubby, Dot, Aura, VibeBot, Kairo and the animal guests.
- `src/panda.ts` models and animates the chef. `src/kitchen.ts` builds the service counter, display case and equipment for both cafés.
- `src/items.ts`: the 3D food and drinks, and latte-art painting.
- `src/game.ts`: the simulation (Cubby driving and carrying, customers, kitchen, staff AI, days, economy).
- `src/ui.ts` + `src/style.css`: HUD, bubbles, grip meter, latte art, screens.
- `src/audio.ts`: generative lofi music and synthesized sound effects (no audio files).
- `src/data.ts`: all content (menu, regulars, letters, days, shop).
- `src/icons.ts`: hand-drawn item icons. `src/illustrations.ts` supplies the lettering, map postcards and controls.
- `src/path.ts`: A* pathfinding.

The models, textures, illustrations and audio are generated in code. Nunito and Fredoka are bundled locally through Fontsource under the SIL Open Font License. The portable game runs without a network connection.
