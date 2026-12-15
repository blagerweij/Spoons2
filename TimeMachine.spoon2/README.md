# TimeMachine

Keeps caches and build output out of your Time Machine backups. It has no hotkeys: on `start` it runs once and sets
the `com.apple.backupd` exclusion attribute on:

1. every folder in `excludeDirs` (Downloads, `~/.gradle`, `~/.npm`, `~/.m2`, `~/Library/Developer`, ... see `init.js` for the full list);
2. build folders of the projects under `rootDir`, recognised by their marker file:

| Marker file | Excluded folder |
|-------------|-----------------|
| `build.gradle`, `build.gradle.kts` | `build` |
| `package.json` | `node_modules` |
| `pom.xml` | `target` |
| `requirements.txt` | `venv` |
| `go.mod` | `vendor` |
| `terraform.lock.hcl` | `.terraform` |

Descent stops at a project root; symlinks are skipped. Each exclusion is logged in the Hammerspoon console.

## Settings (`config`)

| Setting | Default | Description |
|---------|---------|-------------|
| `rootDir` | `~/dev` | folder scanned for projects |
| `excludeDirs` | list of cache folders | folders excluded as a whole |

## Usage

```js
hs.spoons.use("TimeMachine", { source: "blagerweij/Spoons2", start: true })
```

Back to the [overview](../README.md).
