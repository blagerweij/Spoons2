# ScreenManagement

Move the focused window to another screen, keeping its relative position and size.
Fullscreen windows leave fullscreen, move, and go fullscreen again on the new screen.

| Action | Default key | Effect |
|--------|-------------|--------|
| `next` | `ctrl⌥⌘ Up` | move to the next screen |
| `previous` | `ctrl⌥⌘ Down` | move to the previous screen |

## Usage

```js
hs.spoons.use("ScreenManagement", { source: "blagerweij/Spoons2", hotkeys: "default", start: true })

// or your own keys: action name -> [modifiers, key]
hs.spoons.use("ScreenManagement", { source: "blagerweij/Spoons2", hotkeys: { next: [["cmd", "alt"], "right"] }, start: true })
```

Back to the [overview](../README.md).
