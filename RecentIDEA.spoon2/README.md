# RecentIDEA

A small alternative to Apple Spotlight: a chooser that searches installed applications
(`/Applications`, `/System/Applications`, including subfolders) and the recent IntelliJ IDEA projects.
Pick an application to launch it, or a project to open it in IntelliJ.

![Typing "spo" in the chooser](images/recentidea-search.png)

| Action | Default key |
|--------|-------------|
| `show` | `ctrl⌥⌘ Space` |

Choose **Reload applications** at the end of the list to rescan after installing something new.
The newest `IntelliJIdea*` config under `~/Library/Application Support/JetBrains` is used for the project list.

## Usage

```js
hs.spoons.use("RecentIDEA", { source: "blagerweij/Spoons2", hotkeys: "default", start: true })

// or your own keys: action name -> [modifiers, key]
hs.spoons.use("RecentIDEA", { source: "blagerweij/Spoons2", hotkeys: { show: [["cmd"], "space"] }, start: true })
```

Back to the [overview](../README.md).
