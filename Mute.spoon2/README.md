# Mute

Toggle the default microphone's mute state with one key, and keep Zoom and Teams in sync:
Zoom's *Meeting > Mute/Unmute audio* menu item is selected, and Teams (when a call is running) gets `⇧⌘M`.
A large "📵 Muted" / "🎙 On air" message confirms the new state.

| Action | Default key |
|--------|-------------|
| `toggle` | `ctrl⌥ Space` |
| `toggleAlt` | `F20` (a second key for the same action, e.g. a programmable mouse or keyboard button) |

## Usage

```js
hs.spoons.use("Mute", { source: "blagerweij/Spoons2", hotkeys: "default", start: true })

// or your own keys: action name -> [modifiers, key]
hs.spoons.use("Mute", { source: "blagerweij/Spoons2", hotkeys: { toggle: [["cmd", "shift"], "m"] }, start: true })
```

Back to the [overview](../README.md).
