const C = {
  bg: "#F5F8F6", surface: "#FFFFFF", forest: "#3D6B58", green: "#4D8B6F",
  sage: "#8BBF9F", paleGreen: "#D6EDE3", text: "#2D4438", muted: "#8B9E96",
  border: "rgba(44,74,62,0.10)", shadow: "0 2px 16px rgba(44,74,62,0.07)", shadowLg: "0 6px 28px rgba(44,74,62,0.10)",
}

export function LinkForm() {
  return (
    <div className="min-h-screen" style={{ background: C.bg, fontFamily: '-apple-system, "SF Pro Display", sans-serif', maxWidth: 390 }}>
      <div className="flex justify-between items-center px-6 pt-4 pb-1">
        <span className="text-[13px] font-semibold" style={{ color: C.text }}>9:41</span>
        <div className="text-[12px]" style={{ color: C.muted }}>●●● WiFi 🔋</div>
      </div>
      <div className="px-5 pt-3 pb-5">
        <h1 className="text-[32px] font-black tracking-tight" style={{ color: C.forest }}>Partner Sync</h1>
        <p className="text-[13px] mt-0.5" style={{ color: C.muted }}>Share tasks with your co-parent</p>
      </div>

      {/* Account pill */}
      <div className="mx-5 mb-4 px-4 py-3 rounded-2xl flex items-center gap-3" style={{ background: C.surface, boxShadow: C.shadow }}>
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-xl" style={{ background: `linear-gradient(135deg, ${C.sage}, #B8DFC8)` }}>🌿</div>
        <span className="flex-1 text-[14px] font-semibold" style={{ color: C.text }}>Sarah</span>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: C.sage }} />
          <span className="text-[12px]" style={{ color: C.muted }}>Synced 2m ago</span>
        </div>
      </div>

      {/* Form card */}
      <div className="mx-5 rounded-3xl overflow-hidden" style={{ background: C.surface, boxShadow: C.shadowLg }}>
        <div className="px-5 pt-6 pb-4" style={{ background: `linear-gradient(160deg, ${C.paleGreen} 0%, #EAF5EF 100%)` }}>
          <div className="text-4xl mb-3">🤝</div>
          <h2 className="text-[18px] font-black" style={{ color: C.forest }}>Link Your Partner</h2>
          <p className="text-[13px] mt-1 leading-relaxed" style={{ color: C.muted }}>Enter their email to send an invitation to share tasks together.</p>
        </div>

        <div className="p-5 flex flex-col gap-4">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-widest mb-2" style={{ color: C.muted }}>Partner's email</div>
            <div className="px-4 py-3.5 rounded-2xl flex items-center" style={{ background: C.bg, border: `1.5px solid rgba(77,139,111,0.3)` }}>
              <span className="text-[14px]" style={{ color: C.text }}>nick@example.com</span>
            </div>
          </div>

          <button className="w-full py-4 rounded-2xl text-white text-[14px] font-bold flex items-center justify-center gap-2" style={{
            background: `linear-gradient(135deg, ${C.forest}, ${C.green})`,
            boxShadow: `0 8px 24px rgba(44,74,62,0.25)`
          }}>
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
            Send Invite
          </button>
          <p className="text-center text-[12px]" style={{ color: C.muted }}>They'll get a notification to accept your invite</p>
        </div>
      </div>
    </div>
  )
}
