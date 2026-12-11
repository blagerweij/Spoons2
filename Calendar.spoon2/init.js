// Pick a Zoom/Teams meeting (default Ctrl-Alt-Cmd + X) from the macOS Calendar (hs.eventkit),
// covering meetings in progress or starting within the next 15 minutes,
// plus the fixed meetings from the `meetings` setting and from the JSON file named by `configFile`.
//
// Settings (pass via `config` in hs.spoons.use):
//   configFile: JSON file with a root `meetings` array; relative paths resolve against the
//               Hammerspoon config dir (default "zoom.json"); a missing file is ignored
//   meetings:   more fixed meetings, same format as in the file
//
// Meeting format, in the file and in `meetings`:
//   { "text": "My room",  "type": "zoom",  "id": "123456789", "pwd": "secret", "invite": true }
//   { "text": "Zoom url", "type": "zoom",  "url": "https://zoom.us/my/room" }
//   { "text": "Standup",  "type": "teams", "url": "https://teams.microsoft.com/l/meetup-join/..." }
// `type` is "zoom" (default) or "teams". `invite` is Zoom-only (opens Meeting > Invite...).
// Requires Hammerspoon 2 1.0.0-beta.5+ (hs.eventkit + hs.permissions.requestCalendars).

const cah = ["cmd", "alt", "ctrl"]
const WINDOW_MS = 15 * 60 * 1000
const TEAMS = "com.microsoft.teams2"
const ZOOM = "us.zoom.xos"

// Once the meeting has started, Zoom's "Meeting" menu appears: pick "Invite..."
function openInvite(tries = 40) {
    const zoom = hs.application.matchingBundleID(ZOOM)
    // Zoom labels it "Invite..." or "Invite…" depending on version
    const path = ["Invite...", "Invite\u2026"].map(i => ["Meeting", i]).find(p => zoom?.findMenuItemByPath(p))
    if (path) zoom.selectMenuItemByPath(path)
    else if (tries > 0) hs.timer.doAfter(0.5, () => openInvite(tries - 1))
}

const APPS = { zoom: ZOOM, teams: TEAMS }

function openMeeting(m) {
    if (!m) return
    if (m.type === "teams") {
        hs.urlevent.openURLWithBundle(m.url, TEAMS)
        hs.pasteboard.writeString(m.url)
    } else if (m.id) {
        const pwd = m.pwd ? `&pwd=${m.pwd}` : ""
        hs.urlevent.openURLWithBundle(`zoommtg://zoom.us/join?confno=${m.id}${pwd}&zc=0`, ZOOM)
        if (m.invite) openInvite()
    } else if (m.url) {
        hs.urlevent.openURL(m.url)
    }
}

// meeting -> chooser entry
const toEntry = m => ({ ...m, type: m.type ?? "zoom", image: HSImage.fromAppBundle(APPS[m.type ?? "zoom"]) })

// JSON file -> meetings; throws on invalid JSON or an unknown type
function loadFile(file) {
    const path = file.startsWith("/") ? file : `${hs.appinfo.configDir}/${file}`
    if (!hs.fs.exists(path)) return []
    const meetings = JSON.parse(hs.fs.read(path)).meetings ?? []
    for (const m of meetings) {
        if (m.type && !APPS[m.type]) throw new Error(`${file}: unknown meeting type "${m.type}"`)
    }
    return meetings
}

// event -> chooser entry, or null when it holds no Zoom/Teams link
function toChoice(e) {
    const text = `${e.title} (${e.startDate.toTimeString().slice(0, 5)})`
    const all = [e.location, e.url, e.notes].filter(Boolean).join(" ")
    const j = all.match(/https:\/\/[\w.-]*zoom\.us\/j\/(\d+)(?:\?pwd=([^&#\s<>"]+))?/)
    if (j) return toEntry({ type: "zoom", id: j[1], pwd: j[2], text })
    const my = all.match(/https:\/\/[\w.-]*zoom\.us\/my\/[^\s<>"]+/)
    if (my) return toEntry({ type: "zoom", url: my[0], text })
    const t = all.match(/https:\/\/teams\.(?:microsoft|live)\.com\/(?:l\/meetup-join|meet)\/[^\s<>"]+/)
    if (t) return toEntry({ type: "teams", url: t[0], text })
    return null
}

let fixed = [] // meetings from the config file and the `meetings` setting

const chooser = hs.chooser.create()
chooser.placeholder = "Select meeting"
chooser.onSelect = openMeeting

function showMeetings() {
    const now = new Date()
    const events = hs.eventkit.events(now, new Date(now.getTime() + WINDOW_MS))
    const choices = events.filter(e => !e.allDay).map(toChoice).filter(Boolean)
    chooser.setChoices([...choices, ...fixed.map(toEntry)]).show()
}

function pickMeeting() {
    // events() throws while calendar access is missing: ask for it, then retry once
    try {
        return showMeetings()
    } catch (e) {
        Promise.resolve(hs.permissions.requestCalendars()).then(() => {
            try {
                showMeetings()
            } catch (err) {
                hs.ui.alert("No calendar access for Hammerspoon").show()
            }
        })
    }
}

const spoon = module.exports = {
    // JSON file with fixed meetings (root `meetings` array), see the format above
    configFile: "calendar.json",
    // more fixed meetings, e.g. { text: "My Meeting", id: "123456789", pwd: "secret", invite: true }
    meetings: [],

    // Hotkey actions, bound by Hammerspoon, e.g. hs.spoons.use("Calendar", { hotkeys: { meetings: [["cmd", "alt"], "m"] } })
    bindings: {
        meetings: { pressed: pickMeeting, message: "Pick a Zoom/Teams meeting from the calendar" },
    },
    defaultHotkeys: {
        meetings: [cah, "x"],
    },

    start() {
        try {
            fixed = [...loadFile(this.configFile), ...this.meetings]
        } catch (e) {
            console.error(`Calendar: ${e.message}`)
            fixed = [...this.meetings]
        }
        return this
    },
    stop() {
        chooser.hide()
        return this
    },
}
