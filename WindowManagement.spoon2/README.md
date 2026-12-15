# WindowManagement

Resize the focused window to fill its screen or one half of it.

| Action | Default key | Effect |
|--------|-------------|--------|
| `maximize` | `⌥⌘ Return` | window fills the screen |
| `left` | `ctrl⌥⌘ Left` | left half of the screen |
| `right` | `ctrl⌥⌘ Right` | right half of the screen |

## Usage

```js
hs.spoons.use("WindowManagement", { source: "blagerweij/Spoons2", hotkeys: "default", start: true })

// or your own keys: action name -> [modifiers, key]
hs.spoons.use("WindowManagement", { source: "blagerweij/Spoons2", hotkeys: { maximize: [["cmd", "alt"], "up"] }, start: true })
```

Back to the [overview](../README.md).
