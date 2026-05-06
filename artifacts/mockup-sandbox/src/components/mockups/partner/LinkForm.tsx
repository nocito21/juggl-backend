const C = { bg: "#F8F4EF", surface: "#FFFFFF", purple: "#3D3568", purpleMid: "#7B71C2", orange: "#F4845F", mint: "#5BBFB5", text: "#2D2B3D", muted: "#9896A8", border: "rgba(61,53,104,0.09)", shadow: "0 4px 28px rgba(61,53,104,0.10)" }

export function LinkForm() {
  return (
    <div className="min-h-screen" style={{ background: C.bg, fontFamily: '-apple-system, "SF Pro Display", sans-serif', maxWidth: 390 }}>
      <div className="flex justify-between items-center px-6 pt-4 pb-1">
        <span className="text-[13px] font-semibold" style={{ color: C.text }}>9:41</span>
        <div className="flex gap-1 items-center text-xs" style={{ color: C.muted }}>●●● WiFi 🔋</div>
      </div>
      <div className="px-5 pt-3 pb-5">
        <h1 className="text-[32px] font-black tracking-tight" style={{ color: C.purple }}>Partner Sync</h1>
        <p className="text-[13px] mt-0.5" style={{ color: C.muted }}>Share tasks with your co-parent</p>
      </div>

      {/* Account pill */}
      <div className="mx-5 mb-4 px-4 py-3 rounded-2xl flex items-center gap-3" style={{ background: C.surface, boxShadow: C.shadow }}>
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-xl" style={{ background: `linear-gradient(135deg, ${C.purpleMid}, #B8A9F0)` }}>👩</div>
        <div className="flex-1">
          <span className="text-[14px] font-bold" style={{ color: C.text }}>Sarah</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: C.mint }} />
          <span className="text-[12px] font-medium" style={{ color: C.muted }}>Synced 2m ago</span>
        </div>
      </div>

      {/* Link form card */}
      <div className="mx-5 rounded-3xl overflow-hidden" style={{ background: C.surface, boxShadow: C.shadow }}>
        <div className="px-5 pt-6 pb-4" style={{ background: `linear-gradient(160deg, rgba(91,191,181,0.12) 0%, rgba(123,113,194,0.08) 100%)` }}>
          <div className="text-4xl mb-3">🤝</div>
          <h2 className="text-[18px] font-black" style={{ color: C.purple }}>Link Your Partner</h2>
          <p className="text-[13px] mt-1 leading-relaxed" style={{ color: C.muted }}>Enter their email to send an invitation to share tasks together.</p>
        </div>

        <div className="p-5 flex flex-col gap-4">
          {/* Email input */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-widest mb-2" style={{ color: C.muted }}>Partner's email</div>
            <div className="px-4 py-3.5 rounded-2xl flex items-center" style={{ background: C.bg, border: `1.5px solid rgba(123,113,194,0.3)` }}>
              <span className="text-[14px] font-medium" style={{ color: C.text }}>nick@example.com</span>
            </div>
          </div>

          <button className="w-full py-4 rounded-2xl text-white text-[14px] font-bold flex items-center justify-center gap-2" style={{
            background: `linear-gradient(135deg, ${C.mint}, #3DA89F)`,
            boxShadow: `0 8px 24px rgba(91,191,181,0.35)`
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
