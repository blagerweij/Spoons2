// Menu bar stats, a small replacement for mac-stats, as one icon ("Sparkline + capsule"):
// the CPU load history as an area graph (newest on the right) and, beside it, a capsule that fills up with
// the memory used and changes color: green < 80%, orange 80-95%, red > 95%.
// Clicking it opens Activity Monitor.
// Settings (via `config`): cpu, memory (both default true), e.g.
//   hs.spoons.use("Stats", { config: { memory: false }, start: true })

const H = 16 // icon height in points
const SAMPLES = 12 // CPU history length
const STEP = 3 // width of one CPU sample
const CAPSULE = { x: (SAMPLES - 1) * STEP + 3, w: 6 }
const W = CAPSULE.x + CAPSULE.w + 1 // icon width

let item = null
let timer = null
const cpuHistory = Array(SAMPLES).fill(0) // 0..1, newest last

// Capsule colors by memory used: vivid and fully opaque, the same on a dark and a light menu bar
const LEVELS = {
    ok: { red: 0.1, green: 0.85, blue: 0.25 },
    warning: { red: 1, green: 0.58, blue: 0 },
    critical: { red: 1, green: 0.2, blue: 0.2 },
}

function icon(stats, used) {
    const white = { white: 1, alpha: 1 }
    const level = used > 0.95 ? "critical" : used >= 0.8 ? "warning" : "ok"
    const color = LEVELS[level]
    const fillHeight = Math.max(4, used * 14)
    const points = cpuHistory.map((v, i) => ({ x: i * STEP, y: 15 - Math.max(v, 0.04) * 13 }))

    const c = hs.canvas.create({ x: 0, y: 0, w: W, h: H }).appendElements([
        ...(stats.cpu ? [
            // dark grey above the line, light grey below it
            { type: "rectangle", action: "fill", fillColor: { white: 0.2, alpha: 1 }, frame: { x: 0, y: 0, w: (SAMPLES - 1) * STEP, h: H } },
            { type: "segments", action: "fill", fillColor: { white: 0.6, alpha: 1 }, coordinates: [...points, { x: points[SAMPLES - 1].x, y: H }, { x: 0, y: H }] },
            { type: "segments", action: "stroke", strokeColor: white, strokeWidth: 1.5, coordinates: points },
        ] : []),
        ...(stats.memory ? [
            { type: "rectangle", action: "fill", fillColor: { ...white, alpha: 0.35 }, roundedRectRadii: CAPSULE.w / 2, frame: { x: CAPSULE.x, y: 1, w: CAPSULE.w, h: 14 } },
            { type: "rectangle", action: "fill", fillColor: { ...color, alpha: 1 }, roundedRectRadii: CAPSULE.w / 2, frame: { x: CAPSULE.x, y: 15 - fillHeight, w: CAPSULE.w, h: fillHeight } },
        ] : []),
    ])
    const image = c.imageFromCanvas()
    c.destroy()
    return image
}

async function tick(stats) {
    if (stats.cpu) {
        const cpu = await hs.hostinfo.cpuUsage(1)
        cpuHistory.push(Math.min(1, cpu.active / 100))
        cpuHistory.shift()
    }
    const m = stats.memory ? hs.hostinfo.memoryUsage() : null
    // Activity Monitor's "Memory Used"
    const usedBytes = m ? m.appMemory + m.wired + m.compressed : 0
    const used = m ? usedBytes / m.total : 0
    if (!item) return // stop() may have run while waiting
    item.setIcon(icon({ cpu: stats.cpu, memory: !!m }, used))
    const GB = 2 ** 30
    item.setTooltip([
        stats.cpu && `CPU: ${Math.round(cpuHistory[SAMPLES - 1] * 100)}%`,
        m && `Memory: ${(usedBytes / GB).toFixed(1)} GB used, ${((m.total - usedBytes) / GB).toFixed(1)} GB free`,
    ].filter(Boolean).join("\n"))
}

module.exports = {
    cpu: true, // draw the CPU load line
    memory: true, // draw the memory level

    start() {
        if (timer || !(this.cpu || this.memory)) return this
        const stats = { cpu: this.cpu, memory: this.memory }
        item = hs.menubar.create()
        item.setClickCallback(() => hs.application.launchOrFocus("com.apple.ActivityMonitor"))
        timer = hs.timer.doEvery(2, () => tick(stats))
        tick(stats)
        return this
    },
    stop() {
        timer && timer.stop()
        timer = null
        item && item.destroy()
        item = null
        return this
    },
}
