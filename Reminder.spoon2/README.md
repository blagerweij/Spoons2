# Reminder

Opens (or focuses) the Reminders app and chooses *New Reminder*.

| Action | Default key |
|--------|-------------|
| `add` | `ctrl⌥⌘ R` |

## Usage

```js
hs.spoons.use("Reminder", { source: "blagerweij/Spoons2", hotkeys: "default", start: true })

// or your own keys: action name -> [modifiers, key]
hs.spoons.use("Reminder", { source: "blagerweij/Spoons2", hotkeys: { add: [["cmd", "shift"], "r"] }, start: true })
```

Back to the [overview](../README.md).
