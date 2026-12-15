# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A collection of Spoons (plugins) for [Hammerspoon 2](https://github.com/Hammerspoon/Hammerspoon2). Each `*.spoon2/` folder is one self-contained Spoon, written in plain JavaScript. There is no build, lint or test tooling (no package.json); verify changes by loading the Spoon in a running Hammerspoon 2, e.g. `hs.spoons.use("Name", { source: "blagerweij/Spoons2", hotkeys: "default", start: true })`.

## Spoon layout

Every Spoon has `init.js` (the code), `spoon.json` (`name`, `author`, `version`, `description`) and `README.md` (optional `images/` for screenshots). Keep them in sync when changing a Spoon:

- Bump `version` in `spoon.json` when behaviour changes.
- Update the Spoon's `README.md` and the root `README.md` table (actions, default keys, `config` settings).

## `init.js` conventions

`init.js` is a CommonJS module exporting the Spoon object (`module.exports = { ... }`):

- `bindings`: action name → `{ pressed, released?, repeat?, message }`. Hammerspoon binds these to the user's `hotkeys` mapping; unmapped actions stay unbound. `message` describes the action.
- `defaultHotkeys`: action name → `[modifiers, key]`, used with `hotkeys: "default"`.
- `start()` / `stop()`: both return `this`; `stop()` must release everything `start()` created (watchers, taps, timers, canvases).
- Settings are plain properties on the exported object, overridden via `config` in `hs.spoons.use`. Spoons that need them in helper functions do `const spoon = module.exports = { ... }` and read `spoon.setting` (see `ModifiersBinding`, `Clipboard`). Document settings in a header comment at the top of the file.
- Spoons without hotkeys (`TimeMachine`, `ModifiersBinding`, `Stats`) just omit `bindings`.
- Shared modifier shorthand: `const cah = ["cmd", "alt", "ctrl"]` (redefined per file; Spoons share no code).

Spoons are deliberately small (15–320 lines) and share nothing; don't introduce a shared module or build step.
