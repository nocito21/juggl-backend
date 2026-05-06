const C = { bg: "#F8F4EF", surface: "#FFFFFF", purple: "#3D3568", purpleMid: "#7B71C2", orange: "#F4845F", mint: "#5BBFB5", text: "#2D2B3D", muted: "#9896A8", shadow: "0 4px 28px rgba(61,53,104,0.10)" }

export function NoAccount() {
  return (
    <div className="min-h-screen" style={{ background: C.bg, fontFamily: '-apple-system, "SF Pro Display", sans-serif', maxWidth: 390 }}>
      <div className="flex justify-between items-center px-6 pt-4 pb-1">
        <span className="text-[13px] font-semibold" style={{ color: C.text }}>9:41</span>
        <div className="flex gap-1 items-center text-xs" style={{ color: C.muted }}>●●● WiFi 🔋</div>
      </div>
      <div className="px-5 pt-3 pb-6">
        <h1 className="text-[32px] font-black tracking-tight" style={{ color: C.purple }}>Partner Sync</h1>
        <p className="text-[13px] mt-0.5" style={{ color: C.muted }}>Share tasks with your co-parent</p>
      </div>

      <div className="mx-5 rounded-3xl overflow-hidden" style={{ background: C.surface, boxShadow: C.shadow }}>
        {/* Gradient header */}
        <div className="px-6 pt-8 pb-6 flex flex-col items-center" style={{ background: `linear-gradient(160deg, rgba(123,113,194,0.12) 0%, rgba(91,191,181,0.10) 100%)` }}>
          <div className="text-6xl mb-4">🔐</div>
          <h2 className="text-[18px] font-black text-center mb-2" style={{ color: C.purple }}>Sign in first</h2>
          <p className="text-[13px] text-center leading-relaxed" style={{ color: C.muted }}>
            Create a free account to share tasks with your co-parent in real time.
          </p>
        </div>

        <div className="p-5">
          <button className="w-full py-4 rounded-2xl text-white text-[15px] font-bold" style={{
            background: `linear-gradient(135deg, ${C.purple}, ${C.purpleMid})`,
            boxShadow: `0 8px 24px rgba(61,53,104,0.28)`
          }}>
            Sign In or Create Account
          </button>

          <div className="mt-4 flex flex-col gap-3">
            {[
              { icon: "🔄", text: "Auto-sync tasks across devices" },
              { icon: "🤝", text: "Share tasks with your partner" },
              { icon: "🔔", text: "Real-time notifications" },
            ].map(f => (
              <div key={f.text} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center text-base flex-shrink-0" style={{ background: C.bg }}>{f.icon}</div>
                <span className="text-[13px]" style={{ color: C.muted }}>{f.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
