const C = {
  bg: "#F5F8F6",
  surface: "#FFFFFF",
  forest: "#3D6B58",
  green: "#4D8B6F",
  sage: "#8BBF9F",
  paleGreen: "#D6EDE3",
  text: "#2D4438",
  muted: "#8B9E96",
  shadow: "0 2px 20px rgba(44,74,62,0.08)",
}

const endpoints = [
  { method: "POST", path: "/api/auth/signup", desc: "Create account" },
  { method: "POST", path: "/api/auth/signin", desc: "Sign in" },
  { method: "GET",  path: "/api/auth/me",     desc: "Current user" },
  { method: "POST", path: "/api/tasks/sync",  desc: "Sync tasks" },
  { method: "GET",  path: "/api/tasks",       desc: "List tasks" },
  { method: "GET",  path: "/api/partner/status", desc: "Partner status" },
  { method: "POST", path: "/api/partner/link",   desc: "Invite partner" },
  { method: "POST", path: "/api/partner/accept", desc: "Accept invite" },
]

const methodColor: Record<string, string> = {
  GET:  "#4D8B6F",
  POST: "#5B8FBF",
  PATCH:"#9B7CC2",
  DELETE:"#C06B5A",
}

export default function App() {
  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: '-apple-system, "SF Pro Display", sans-serif', padding: "48px 24px" }}>
      <div style={{ maxWidth: 560, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 40 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 18,
            background: `linear-gradient(145deg, ${C.green}, ${C.sage})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 28, boxShadow: `0 10px 28px rgba(77,139,111,0.30)`
          }}>🌿</div>
          <div>
            <h1 style={{ fontSize: 28, fontWeight: 900, color: C.forest, margin: 0, letterSpacing: "-0.5px" }}>Juggl API</h1>
            <p style={{ fontSize: 13, color: C.muted, margin: 0 }}>Backend for the Juggl iOS app</p>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: C.sage }} />
            <span style={{ fontSize: 13, fontWeight: 600, color: C.green }}>Live</span>
          </div>
        </div>

        {/* Health card */}
        <div style={{ background: C.surface, borderRadius: 20, padding: "20px 24px", marginBottom: 16, boxShadow: C.shadow }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: C.muted, marginBottom: 12 }}>Health</div>
          <div style={{ display: "flex", gap: 12 }}>
            <a href="/api/healthz" target="_blank" rel="noreferrer"
              style={{ flex: 1, padding: "12px 16px", background: C.paleGreen, borderRadius: 12, textDecoration: "none", display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 14 }}>🟢</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: C.forest }}>GET /api/healthz</span>
            </a>
          </div>
        </div>

        {/* Endpoints */}
        <div style={{ background: C.surface, borderRadius: 20, overflow: "hidden", boxShadow: C.shadow, marginBottom: 16 }}>
          <div style={{ padding: "20px 24px 12px", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: C.muted }}>Endpoints</div>
          {endpoints.map((e, i) => (
            <div key={e.path} style={{
              display: "flex", alignItems: "center", gap: 12, padding: "12px 24px",
              borderTop: i === 0 ? "none" : `1px solid rgba(44,74,62,0.06)`
            }}>
              <span style={{
                fontSize: 10, fontWeight: 800, letterSpacing: "0.05em",
                padding: "3px 8px", borderRadius: 6,
                background: `${methodColor[e.method]}18`,
                color: methodColor[e.method], flexShrink: 0, minWidth: 44, textAlign: "center"
              }}>{e.method}</span>
              <code style={{ fontSize: 13, color: C.text, flex: 1 }}>{e.path}</code>
              <span style={{ fontSize: 12, color: C.muted }}>{e.desc}</span>
            </div>
          ))}
        </div>

        {/* iOS note */}
        <div style={{ background: C.surface, borderRadius: 20, padding: "20px 24px", boxShadow: C.shadow }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: C.muted, marginBottom: 10 }}>iOS App</div>
          <p style={{ fontSize: 13, color: C.muted, margin: "0 0 12px", lineHeight: 1.6 }}>
            Update <code style={{ background: C.bg, padding: "2px 6px", borderRadius: 6, color: C.text }}>JugglConstants.API.baseURL</code> in <code style={{ background: C.bg, padding: "2px 6px", borderRadius: 6, color: C.text }}>Constants.swift</code> to this domain to connect the app.
          </p>
          <div style={{ padding: "10px 14px", background: C.bg, borderRadius: 12, fontFamily: "monospace", fontSize: 12, color: C.forest, wordBreak: "break-all" }}>
            {window.location.origin}
          </div>
        </div>

        <p style={{ textAlign: "center", fontSize: 12, color: C.muted, marginTop: 32 }}>
          Juggl backend · Auth · Task sync · Partner sharing
        </p>
      </div>
    </div>
  )
}
