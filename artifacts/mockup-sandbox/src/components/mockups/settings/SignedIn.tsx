const C = {
  bg: "#F5F8F6", surface: "#FFFFFF", forest: "#2C4A3E", green: "#4D8B6F",
  sage: "#8BBF9F", paleGreen: "#D6EDE3", text: "#1C2B25", muted: "#8B9E96",
  border: "rgba(44,74,62,0.08)", shadow: "0 2px 16px rgba(44,74,62,0.07)",
}

function Row({ emoji, title, sub, grad, badge, last }: { emoji: string; title: string; sub: string; grad: string; badge?: string; last?: boolean }) {
  return (
    <div className="flex items-center gap-3.5 px-4 py-3.5" style={{ borderBottom: last ? 'none' : `1px solid ${C.border}` }}>
      <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0" style={{ background: grad }}>{emoji}</div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="text-[14px] font-semibold" style={{ color: C.text }}>{title}</span>
          {badge && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: C.paleGreen, color: C.green }}>{badge}</span>}
        </div>
        <div className="text-[12px]" style={{ color: C.muted }}>{sub}</div>
      </div>
      <svg className="w-4 h-4" style={{ color: C.muted }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
    </div>
  )
}

export function SignedIn() {
  return (
    <div className="min-h-screen" style={{ background: C.bg, fontFamily: '-apple-system, "SF Pro Display", sans-serif', maxWidth: 390 }}>
      <div className="flex justify-between items-center px-6 pt-4 pb-1">
        <span className="text-[13px] font-semibold" style={{ color: C.text }}>9:41</span>
        <div className="text-[12px]" style={{ color: C.muted }}>●●● WiFi 🔋</div>
      </div>

      <div className="flex justify-between items-center px-5 pt-3 pb-6">
        <h1 className="text-[32px] font-black tracking-tight" style={{ color: C.forest }}>Settings</h1>
        <button className="w-8 h-8 rounded-full flex items-center justify-center text-sm" style={{ background: C.surface, color: C.muted, boxShadow: C.shadow }}>✕</button>
      </div>

      {/* Signed-in account card */}
      <div className="mx-5 mb-4 p-4 rounded-2xl" style={{ background: C.surface, boxShadow: C.shadow }}>
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl" style={{ background: `linear-gradient(135deg, ${C.sage}, #B8DFC8)` }}>🌿</div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[15px] font-bold" style={{ color: C.text }}>Sarah</span>
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: C.sage }} />
            </div>
            <div className="flex items-center gap-1.5 text-[12px]" style={{ color: C.muted }}>
              <span>☁️</span><span>Last synced 2 minutes ago</span>
            </div>
          </div>
          <button className="px-3 py-1.5 rounded-full text-[12px] font-bold" style={{ background: "#FEF0EE", color: "#C0624E" }}>Sign Out</button>
        </div>
      </div>

      <div className="px-5 mb-2"><span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: C.muted }}>Features</span></div>
      <div className="mx-5 mb-4 rounded-2xl overflow-hidden" style={{ background: C.surface, boxShadow: C.shadow }}>
        <Row emoji="🤝" title="Partner Sync" sub="Linked with Nick" grad="linear-gradient(135deg, #A8D5B8, #C8EDDA)" badge="Linked" />
        <Row emoji="📊" title="Weekly Summary" sub="View your productivity insights" grad="linear-gradient(135deg, #C5E0D2, #DFF0E8)" />
        <Row emoji="📋" title="Task Templates" sub="Quick start with templates" grad="linear-gradient(135deg, #B8DFC8, #D6EDDF)" last />
      </div>

      <div className="px-5 mb-2"><span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: C.muted }}>People</span></div>
      <div className="mx-5 rounded-2xl overflow-hidden" style={{ background: C.surface, boxShadow: C.shadow }}>
        {[
          { e: "🌿", n: "Sarah (you)", r: "Family · Personal", admin: true },
          { e: "🌱", n: "Nick", r: "Business", admin: false },
        ].map((m, i, arr) => (
          <div key={m.n} className="flex items-center gap-3.5 px-4 py-3.5" style={{ borderBottom: i < arr.length - 1 ? `1px solid ${C.border}` : 'none' }}>
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-xl" style={{ background: C.bg }}>{m.e}</div>
            <div className="flex-1">
              <div className="text-[14px] font-semibold" style={{ color: C.text }}>{m.n}</div>
              <div className="text-[12px]" style={{ color: C.muted }}>{m.r}</div>
            </div>
            {m.admin && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: C.paleGreen, color: C.green }}>Admin</span>}
          </div>
        ))}
      </div>
    </div>
  )
}
