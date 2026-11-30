# HCunion PvP HUD patch

This patch adds only a lightweight browser-side input HUD to the existing launcher:

- WASD keystroke indicators
- Mouse clicks-per-second counter for clicks inside the game frame (not verified attack clicks)
- HUD visibility, widget toggles, and configurable HUD toggle key in the existing config panel (default F8)
- Settings saved in this browser

## Install
Replace `runtime/1.8.8-wasm/index.html` in your own HCunion checkout with the included file and place `pvp-hud.js` beside it. Commit/push the changes to your own fork or repository and let Pages deploy. Back up your original first.

## Important compatibility limits
The linked repository is a small launcher, not the Eaglercraft game source. It downloads an external EPW/WASM-GC package at runtime. This patch does not patch the game binary, so it cannot provide true in-game armor/potion/FPS data, toggle-sprint, independent free-look, or a Java 1.7-style block-hit animation. The crosshair option already present in the launcher is a separate overlay preview, not the Minecraft crosshair.

This HUD is observational only and does not automate clicks, aim, movement, or attacks. Mouse CPS counts pointer clicks anywhere within the game container and may differ from actual attack CPS. Check your server rules before using client overlays.
