# Stats

A small replacement for mac-stats: one menu bar icon showing the CPU load history as an area graph
(newest on the right) and, beside it, a capsule that fills up with the memory used. The capsule is green below 80%
used, orange at 80-95% and red above 95%. Clicking the icon opens Activity Monitor. It has no hotkeys.

![Stats menu bar icon](images/stats-menubar.png)

## Settings (`config`)

| Setting | Default | Description |
|---------|---------|-------------|
| `cpu` | `true` | show the CPU graph |
| `memory` | `true` | show the memory capsule |

```js
hs.spoons.use("Stats", { config: { memory: false }, source: "blagerweij/Spoons2", start: true })
```

## Usage

```js
hs.spoons.use("Stats", { source: "blagerweij/Spoons2", start: true })
```

Back to the [overview](../README.md).
