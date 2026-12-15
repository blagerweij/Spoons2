# TerminalSwitch

Toggle between your terminal and the application you were using before.
From any other app the hotkey remembers that app and focuses the terminal; from the terminal it goes back.

| Action | Default key |
|--------|-------------|
| `toggle` | `⌥ Space` |

## Settings (`config`)

| Setting | Default | Description |
|---------|---------|-------------|
| `terminalApp` | `com.apple.Terminal` | bundle ID of your terminal, e.g. `com.googlecode.iterm2`, `io.alacritty` |

```js
hs.spoons.use("TerminalSwitch", { config: { terminalApp: "com.googlecode.iterm2" }, hotkeys: "default", start: true })
```

## Usage

```js
hs.spoons.use("TerminalSwitch", { source: "blagerweij/Spoons2", hotkeys: "default", start: true })

// or your own keys: action name -> [modifiers, key]
hs.spoons.use("TerminalSwitch", { source: "blagerweij/Spoons2", hotkeys: { toggle: [["cmd"], "escape"] }, start: true })
```

Back to the [overview](../README.md).
