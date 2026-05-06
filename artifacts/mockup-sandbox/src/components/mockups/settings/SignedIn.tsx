const C = {
  bg: "#F8F4EF", surface: "#FFFFFF", purple: "#3D3568", purpleMid: "#7B71C2",
  orange: "#F4845F", mint: "#5BBFB5", gold: "#E9C46A", text: "#2D2B3D", muted: "#9896A8",
  border: "rgba(61,53,104,0.08)", shadow: "0 3px 20px rgba(61,53,104,0.08)",
}

function NavCard({ emoji, title, subtitle, grad, badge }: { emoji: string; title: string; subtitle: string; grad: string; badge?: string }) {
  return (
    <div className="mx-5 mb-3 p-4 rounded-2xl flex items-center gap-3.5" style={{ background: C.surface, boxShadow: C.shadow }}>
      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: grad }}>{emoji}</div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="text-[14px] font-bold" style={{ color: C.text }}>{title}</span>
          {badge && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white" style={{ background: C.mint }}>{badge}</span>}
        </div>
        <div className="text-[12px]" style={{ color: C.muted }}>{subtitle}</div>
      </div>
      <svg className="w-4 h-4 flex-shrink-0" style={{ color: C.muted }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
    </div>
  )
}

export function SignedIn() {
  return (
    <div className="min-h-screen" style={{ background: C.bg, fontFamily: '-apple-system, "SF Pro Display", sans-serif', maxWidth: 390 }}>
      <div className="flex justify-between items-center px-6 pt-4 pb-1">
        <span className="text-[13px] font-semibold" style={{ color: C.text }}>9:41</span>
        <div className="flex gap-1 items-center text-xs" style={{ color: C.muted }}>●●● WiFi 🔋</div>
      </div>

      <div className="flex justify-between items-center px-5 pt-3 pb-5">
        <h1 className="text-[32px] font-black tracking-tight" style={{ color: C.purple }}>Settings</h1>
        <button className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: C.surface, color: C.muted, boxShadow: C.shadow }}>✕</button>
      </div>

      {/* Pro badge */}
      <div className="mx-5 mb-4 px-4 py-3 rounded-2xl flex items-center gap-2" style={{ background: `linear-gradient(135deg, rgba(91,191,181,0.15), rgba(184,169,240,0.15))`, border: `1.5px solid rgba(91,191,181,0.3)` }}>
        <span className="text-base">✨</span>
        <span className="text-[14px] font-bold" style={{ color: C.purple }}>Juggl Pro</span>
        <div className="ml-auto flex items-center gap-1">
          <div className="w-2 h-2 rounded-full" style={{ background: C.mint }} />
          <span className="text-[12px] font-semibold" style={{ color: C.mint }}>Active</span>
        </div>
      </div>

      {/* Cloud account — SIGNED IN */}
      <div className="mx-5 mb-4 p-4 rounded-2xl" style={{ background: C.surface, boxShadow: C.shadow }}>
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-full flex items-center justify-center text-2xl" style={{ background: `linear-gradient(135deg, ${C.purpleMid}, #B8A9F0)` }}>
            👩
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[15px] font-bold" style={{ color: C.text }}>Sarah</span>
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: C.mint }} />
            </div>
            <div className="flex items-center gap-1.5 text-[12px]" style={{ color: C.muted }}>
              <span>☁️</span>
              <span>Last synced 2 minutes ago</span>
            </div>
          </div>
          <button className="px-3 py-1.5 rounded-full text-xs font-bold" style={{ background: "rgba(244,132,95,0.12)", color: C.orange }}>Sign Out</button>
        </div>
      </div>

      <div className="px-5 mb-2"><span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: C.muted }}>Your space</span></div>
      <NavCard emoji="🤝" title="Partner Sync" subtitle="Linked with Nick" grad="linear-gradient(135deg, #5BBFB5, #8AE6C0)" badge="Linked" />
      <NavCard emoji="📊" title="Weekly Summary" subtitle="View your productivity insights" grad="linear-gradient(135deg, #E9C46A, #F9D987)" />
      <NavCard emoji="📋" title="Task Templates" subtitle="Quick start with templates" grad={`linear-gradient(135deg, ${C.orange}, #F9C784)`} />

      <div className="px-5 mt-1 mb-2"><span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: C.muted }}>People</span></div>
      <div className="mx-5 rounded-2xl overflow-hidden" style={{ background: C.surface, boxShadow: C.shadow }}>
        {[{ e: "👩", n: "Sarah (you)", r: "Family · Personal", admin: true }, { e: "👨", n: "Nick", r: "Business" }].map((m, i, arr) => (
          <div key={m.n} className="flex items-center gap-3.5 px-4 py-3.5" style={{ borderBottom: i < arr.length - 1 ? `1px solid ${C.border}` : 'none' }}>
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-xl" style={{ background: C.bg }}>{m.e}</div>
            <div className="flex-1">
              <div className="text-[14px] font-bold" style={{ color: C.text }}>{m.n}</div>
              <div className="text-[12px]" style={{ color: C.muted }}>{m.r}</div>
            </div>
            {m.admin && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: `rgba(61,53,104,0.1)`, color: C.purpleMid }}>Admin</span>}
          </div>
        ))}
      </div>
    </div>
  )
}
