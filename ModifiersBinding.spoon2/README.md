# ModifiersBinding

Calls your function when a modifier key is tapped 2x or 3x in a row, e.g. triple-tap `ctrl`.
Pressing the modifier together with another key (like `ctrl A`) counts as a shortcut, not a tap.
It has no hotkeys of its own: you supply the `action`.

## Settings (`config`)

| Setting | Default | Description |
|---------|---------|-------------|
| `modifier` | `ctrl` | `ctrl`, `alt` (or `opt`), `cmd` or `shift` |
| `presses` | `3` | `2` or `3` |
| `interval` | `1` | maximum seconds between two presses |
| `action` | logs a warning | function called when the sequence is completed |

```js
hs.spoons.use("ModifiersBinding", {
    source: "blagerweij/Spoons2",
    config: { modifier: "ctrl", presses: 3, action: () => hs.alert.show("hi") },
    start: true,
})
```

Back to the [overview](../README.md).
