# Spoons2

Spoons for [Hammerspoon 2](https://github.com/Hammerspoon/Hammerspoon2). Each `*.spoon2` folder is one Spoon.

```js
// default hotkeys
hs.spoons.use("WindowManagement", { source: "blagerweij/Spoons2", hotkeys: "default", start: true })

// your own hotkeys: map action names (see table) to [modifiers, key]; unmapped actions stay unbound
hs.spoons.use("WindowManagement", {
    source: "blagerweij/Spoons2",
    hotkeys: { maximize: [["cmd", "alt"], "up"], left: [["cmd", "alt"], "left"] },
    start: true,
})
```

Each Spoon lists its actions in `bindings` (`pressed`, optional `released` / `repeat`, and a `message` describing it)
and its default keys in `defaultHotkeys`.

Click a Spoon for its documentation. `cah` below is `ctrl⌥⌘`.

| [Spoon](Spoon.spoon2/README.md) | Actions (default key) | Settings (`config`) |
|-------|-----------------------|---------------------|
| [WindowManagement](WindowManagement.spoon2/README.md) | `maximize` (`⌥⌘ Return`), `left` (`cah Left`), `right` (`cah Right`) | |
| [ScreenManagement](ScreenManagement.spoon2/README.md) | `next` (`cah Up`), `previous` (`cah Down`): move window to another screen | |
| [TerminalSwitch](TerminalSwitch.spoon2/README.md) | `toggle` (`⌥ Space`): terminal / previous app | `terminalApp` (bundle ID) |
| [Spotlight](Spotlight.spoon2/README.md) | `show` (`cah Space`): app / IntelliJ project launcher | |
| [Mouse](Mouse.spoon2/README.md) | `show` (`ctrl-alt-cmd-M`): shows the mouse pointer (ping rings to 8.8.8.8) | |
| [TimeMachine](TimeMachine.spoon2/README.md) | none; excludes caches and build folders from Time Machine on start | `rootDir`, `excludeDirs` |
| [Calendar](Calendar.spoon2/README.md) | `meetings` (`cah X`): join from macOS Calendar | `meetings` |
| [Mute](Mute.spoon2/README.md) | `toggle` (`ctrl⌥ Space`), `toggleAlt` (`F20`): microphone mute (also Zoom / Teams) | |
| [Spotify](Spotify.spoon2/README.md) | `playpause` (`cah P`) | |
| [Reminder](Reminder.spoon2/README.md) | `add` (`cah R`): new reminder | |
| [Presentify](Presentify.spoon2/README.md) | `draw` (`ctrl A`), `spotlight` (`ctrl S`), `highlight` (`ctrl H`) | `drawHotkeys` (default `false`) |
| [Slack](Slack.spoon2/README.md) | `switchChannel` (`cah K`) | |
| [Clipboard](Clipboard.spoon2/README.md) | `show` (`cah V`): pick one of the last 10 copies (text / image) and paste it | `maxItems`, `maxAgeHours`, `thumbnailSize`, `chooserWidth`, `placeholder`, `skipTypes`, `secretTypes`, `passwordManagerExtensions` |
| [ModifiersBinding](ModifiersBinding.spoon2/README.md) | none; calls your `action` when a modifier is tapped 2x / 3x in a row | `modifier` (`ctrl`/`alt`/`cmd`/`shift`), `presses` (`2`/`3`), `interval` (seconds), `action` (function) |
| [Stats](Stats.spoon2/README.md) | none; one menu bar icon: CPU load as an area graph with a memory capsule beside it (green < 80% used, orange 80-95%, red > 95%); click opens Activity Monitor | `cpu`, `memory` (both default `true`) |

Presentify's drawing keys (`Esc`, `Ctrl Z`, `+` `-`) only exist while drawing and are fixed. With `drawHotkeys: true`, `Ctrl F` `L` `R` `O` (tool) and `Ctrl 1`-`6` (color) exist too.
