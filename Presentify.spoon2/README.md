# Presentify

Presentation tools for demos and screen sharing.

| Action | Default key | Effect |
|--------|-------------|--------|
| `draw` | `ctrl A` | annotate the screen; press again or `Esc` to stop and clear |
| `spotlight` | `ctrl S` | dim everything except a circle around the mouse; press again to stop |
| `highlight` | `ctrl H` | draw a circle around the mouse; press again to stop |

### Spotlight (`ctrl S`)

![Spotlight](images/presentify-spotlight.png)

### Highlight (`ctrl H`)

![Highlight](images/presentify-highlight.png)

## Drawing (`ctrl A`)

![Drawing](images/presentify-draw.png)

- Hold `ctrl` and use the left mouse button to draw. Without `ctrl`, clicks go to the apps below.
- `ctrl Z` undoes the last shape, `+` / `-` change the thickness.
- A menu bar icon shows the current tool and color. Click it, or right-click anywhere (with `ctrl` held), to change them.
  Tools: free draw, line, rectangle, ellipse. Colors: red, green, blue, yellow, white, black.
- While `ctrl` is held, a crosshair in the current color follows the mouse (macOS does not allow replacing the cursor itself).
- With `drawHotkeys: true` the tools and colors also get keys: `ctrl F` `L` `R` `O` (tool) and `ctrl 1`-`6` (color).

## Settings (`config`)

| Setting | Default | Description |
|---------|---------|-------------|
| `drawHotkeys` | `false` | enable the tool and color keys while drawing |

```js
hs.spoons.use("Presentify", { config: { drawHotkeys: true }, hotkeys: "default", start: true })
```

## Usage

```js
hs.spoons.use("Presentify", { source: "blagerweij/Spoons2", hotkeys: "default", start: true })

// or your own keys: action name -> [modifiers, key]
hs.spoons.use("Presentify", { source: "blagerweij/Spoons2", hotkeys: { draw: [["cmd", "shift"], "d"] }, start: true })
```

Back to the [overview](../README.md).
