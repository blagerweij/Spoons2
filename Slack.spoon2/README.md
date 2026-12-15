# Slack

From any app: focuses Slack and presses `⌘K`, so you can type a channel or person to jump to.

| Action | Default key |
|--------|-------------|
| `switchChannel` | `ctrl⌥⌘ K` |

## Usage

```js
hs.spoons.use("Slack", { source: "blagerweij/Spoons2", hotkeys: "default", start: true })

// or your own keys: action name -> [modifiers, key]
hs.spoons.use("Slack", { source: "blagerweij/Spoons2", hotkeys: { switchChannel: [["cmd", "shift"], "k"] }, start: true })
```

Back to the [overview](../README.md).
