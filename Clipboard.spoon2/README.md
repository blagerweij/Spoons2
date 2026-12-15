# Clipboard

Clipboard history. Remembers the last copies (text and images, in memory only, never written to disk).
The hotkey shows them in a chooser; picking one puts it back on the clipboard and pastes it into the previous app.
Images get a thumbnail next to the chooser.

Temporary and auto-generated clipboard content (per [nspasteboard.org](http://nspasteboard.org)) is never recorded.
Passwords from 1Password and Bitwarden (app or Chrome extension) are recorded and pasteable, but shown masked.

![Clipboard history chooser](images/clipboard-history.png)

Images get a thumbnail to the right of the chooser:

![Image entry with thumbnail](images/clipboard-image.png)

| Action | Default key |
|--------|-------------|
| `show` | `ctrl⌥⌘ V` |

## Settings (`config`)

| Setting | Default | Description |
|---------|---------|-------------|
| `maxItems` | `10` | number of copies kept |
| `maxAgeHours` | `8` | older copies are dropped |
| `thumbnailSize` | `240` | image preview size in px |
| `chooserWidth` | `0.5` | fraction of the screen width |
| `placeholder` | `Clipboard history` | chooser placeholder text |
| `skipTypes` | nspasteboard transient / auto-generated | pasteboard types that are never recorded |
| `secretTypes` | concealed, 1Password | pasteboard types shown masked |
| `passwordManagerExtensions` | 1Password, Bitwarden | Chrome extension IDs treated as password managers |

```js
hs.spoons.use("Clipboard", { config: { maxItems: 25, maxAgeHours: 24 }, hotkeys: "default", start: true })
```

## Usage

```js
hs.spoons.use("Clipboard", { source: "blagerweij/Spoons2", hotkeys: "default", start: true })

// or your own keys: action name -> [modifiers, key]
hs.spoons.use("Clipboard", { source: "blagerweij/Spoons2", hotkeys: { show: [["cmd", "shift"], "v"] }, start: true })
```

Back to the [overview](../README.md).
