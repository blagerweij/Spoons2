# Mouse

Lost your pointer? The hotkey draws a ring that closes in on it, then sends out a ripple that grows and fades
for every ping to `8.8.8.8`. Green means the ping was answered, red means it failed, so it doubles as a quick
connectivity check.

![Green ripples around the pointer](images/mouse-ripples.png)

| Action | Default key |
|--------|-------------|
| `show` | `ctrl⌥⌘ M` |

## Usage

```js
hs.spoons.use("Mouse", { source: "blagerweij/Spoons2", hotkeys: "default", start: true })

// or your own keys: action name -> [modifiers, key]
hs.spoons.use("Mouse", { source: "blagerweij/Spoons2", hotkeys: { show: [["cmd", "shift"], "m"] }, start: true })
```

Back to the [overview](../README.md).
