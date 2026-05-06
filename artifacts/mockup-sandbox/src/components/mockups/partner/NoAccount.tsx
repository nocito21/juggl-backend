const C = {
  bg: "#F5F8F6", surface: "#FFFFFF", forest: "#2C4A3E", green: "#4D8B6F",
  sage: "#8BBF9F", paleGreen: "#D6EDE3", text: "#1C2B25", muted: "#8B9E96",
  shadow: "0 6px 28px rgba(44,74,62,0.10)",
}

export function NoAccount() {
  return (
    <div className="min-h-screen" style={{ background: C.bg, fontFamily: '-apple-system, "SF Pro Display", sans-serif', maxWidth: 390 }}>
      <div className="flex justify-between items-center px-6 pt-4 pb-1">
        <span className="text-[13px] font-semibold" style={{ color: C.text }}>9:41</span>
        <div className="text-[12px]" style={{ color: C.muted }}>●●● WiFi 🔋</div>
      </div>
      <div className="px-5 pt-3 pb-6">
        <h1 className="text-[32px] font-black tracking-tight" style={{ color: C.forest }}>Partner Sync</h1>
        <p className="text-[13px] mt-0.5" style={{ color: C.muted }}>Share tasks with your co-parent</p>
      </div>

      <div className="mx-5 rounded-3xl overflow-hidden" style={{ background: C.surface, boxShadow: C.shadow }}>
        {/* Header strip */}
        <div className="px-6 pt-8 pb-6 flex flex-col items-center" style={{ background: `linear-gradient(160deg, ${C.paleGreen} 0%, #EAF5EF 100%)` }}>
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl mb-4" style={{ background: C.surface }}>🔐</div>
          <h2 className="text-[18px] font-black text-center mb-2" style={{ color: C.forest }}>Sign in first</h2>
          <p className="text-[13px] text-center leading-relaxed" style={{ color: C.muted }}>Create a free account to share tasks with your co-parent in real time.</p>
        </div>

        <div className="p-5">
          <button className="w-full py-4 rounded-2xl text-white text-[14px] font-bold mb-5" style={{
            background: `linear-gradient(135deg, ${C.forest}, ${C.green})`,
            boxShadow: `0 8px 24px rgba(44,74,62,0.25)`
          }}>
            Sign In or Create Account
          </button>

          <div className="flex flex-col gap-3.5">
            {[
              { icon: "🔄", text: "Auto-sync tasks across all your devices" },
              { icon: "🤝", text: "Share tasks with your partner in real time" },
              { icon: "🔔", text: "Get notified when tasks are completed" },
            ].map(f => (
              <div key={f.text} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center text-base flex-shrink-0" style={{ background: C.paleGreen }}>{f.icon}</div>
                <span className="text-[13px]" style={{ color: C.muted }}>{f.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
