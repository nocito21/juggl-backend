const C = {
  bg: "#F5F8F6", surface: "#FFFFFF", forest: "#2C4A3E", green: "#4D8B6F",
  sage: "#8BBF9F", paleGreen: "#D6EDE3", text: "#1C2B25", muted: "#8B9E96",
  border: "rgba(44,74,62,0.08)", shadow: "0 2px 16px rgba(44,74,62,0.07)",
}

function Row({ emoji, title, sub, grad, last }: { emoji: string; title: string; sub: string; grad: string; last?: boolean }) {
  return (
    <div className="flex items-center gap-3.5 px-4 py-3.5" style={{ borderBottom: last ? 'none' : `1px solid ${C.border}` }}>
      <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0" style={{ background: grad }}>{emoji}</div>
      <div className="flex-1">
        <div className="text-[14px] font-semibold" style={{ color: C.text }}>{title}</div>
        <div className="text-[12px]" style={{ color: C.muted }}>{sub}</div>
      </div>
      <svg className="w-4 h-4" style={{ color: C.muted }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
    </div>
  )
}

export function SignedOut() {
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

      {/* Cloud — signed out */}
      <button className="mx-5 mb-4 w-[calc(100%-40px)] p-4 rounded-2xl flex items-center gap-3.5 text-left" style={{ background: C.surface, boxShadow: C.shadow }}>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `linear-gradient(135deg, ${C.sage}, #B8DFC8)` }}>
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
        </div>
        <div className="flex-1">
          <div className="text-[14px] font-bold" style={{ color: C.text }}>Sign in to sync & share</div>
          <div className="text-[12px]" style={{ color: C.muted }}>Back up tasks, link with your partner</div>
        </div>
        <svg className="w-4 h-4 flex-shrink-0" style={{ color: C.muted }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
      </button>

      <div className="px-5 mb-2"><span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: C.muted }}>Features</span></div>
      <div className="mx-5 mb-4 rounded-2xl overflow-hidden" style={{ background: C.surface, boxShadow: C.shadow }}>
        <Row emoji="🤝" title="Partner Sync" sub="Share tasks with your co-parent" grad="linear-gradient(135deg, #A8D5B8, #C8EDDA)" />
        <Row emoji="📊" title="Weekly Summary" sub="View your productivity insights" grad="linear-gradient(135deg, #C5E0D2, #DFF0E8)" />
        <Row emoji="📋" title="Task Templates" sub="Quick start with templates" grad="linear-gradient(135deg, #B8DFC8, #D6EDDF)" last />
      </div>

      <div className="px-5 mb-2"><span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: C.muted }}>People</span></div>
      <div className="mx-5 rounded-2xl overflow-hidden" style={{ background: C.surface, boxShadow: C.shadow }}>
        {[{ e: "🌿", n: "Sarah", r: "Family · Personal" }, { e: "🌱", n: "Nick", r: "Business" }].map((m, i, arr) => (
          <div key={m.n} className="flex items-center gap-3.5 px-4 py-3.5" style={{ borderBottom: i < arr.length - 1 ? `1px solid ${C.border}` : 'none' }}>
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-xl" style={{ background: C.bg }}>{m.e}</div>
            <div>
              <div className="text-[14px] font-semibold" style={{ color: C.text }}>{m.n}</div>
              <div className="text-[12px]" style={{ color: C.muted }}>{m.r}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
