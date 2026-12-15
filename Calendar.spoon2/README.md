# Calendar

Join a Zoom or Teams meeting with one key. A chooser lists the meetings from your macOS Calendar that are in
progress or start within the next 15 minutes (the Zoom/Teams link is found in the event's location, URL or notes),
plus any fixed meetings you configure, such as your personal Zoom room.

| Action | Default key |
|--------|-------------|
| `meetings` | `ctrl⌥⌘ X` |

Calendar access is requested on first use (needs Hammerspoon 2 1.0.0-beta.5 or newer).

## Fixed meetings

Put them in a JSON file (default `zoom.json` in the Hammerspoon config dir; a missing file is ignored) and/or in the `meetings` setting:

```json
{ "meetings": [
    { "text": "My room",  "type": "zoom",  "id": "123456789", "pwd": "secret", "invite": true },
    { "text": "Zoom url", "type": "zoom",  "url": "https://zoom.us/my/room" },
    { "text": "Standup",  "type": "teams", "url": "https://teams.microsoft.com/l/meetup-join/..." }
] }
```

`type` is `zoom` (default) or `teams`. `invite: true` (Zoom only) opens *Meeting > Invite...* once the meeting has started.
Teams links are also copied to the clipboard.

## Settings (`config`)

| Setting | Default | Description |
|---------|---------|-------------|
| `configFile` | `zoom.json` | JSON file with a `meetings` array; relative paths resolve against the Hammerspoon config dir |
| `meetings` | none | more fixed meetings, same format |

## Usage

```js
hs.spoons.use("Calendar", { source: "blagerweij/Spoons2", hotkeys: "default", start: true })

// or your own keys: action name -> [modifiers, key]
hs.spoons.use("Calendar", { source: "blagerweij/Spoons2", hotkeys: { meetings: [["cmd", "alt", "ctrl"], "x"] }, start: true })
```

Back to the [overview](../README.md).
