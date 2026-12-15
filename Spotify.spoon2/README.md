# Spotify

Play/pause Spotify from anywhere.

| Action | Default key |
|--------|-------------|
| `playpause` | `ctrl⌥⌘ P` |

## Usage

```js
hs.spoons.use("Spotify", { source: "blagerweij/Spoons2", hotkeys: "default", start: true })

// or your own keys: action name -> [modifiers, key]
hs.spoons.use("Spotify", { source: "blagerweij/Spoons2", hotkeys: { playpause: [[], "f8"] }, start: true })
```

Back to the [overview](../README.md).
