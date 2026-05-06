const C = { bg: "#F8F4EF", surface: "#FFFFFF", purple: "#3D3568", purpleMid: "#7B71C2", orange: "#F4845F", mint: "#5BBFB5", gold: "#E9C46A", text: "#2D2B3D", muted: "#9896A8", border: "rgba(61,53,104,0.09)", shadow: "0 4px 28px rgba(61,53,104,0.10)" }

export function Pending() {
  return (
    <div className="min-h-screen" style={{ background: C.bg, fontFamily: '-apple-system, "SF Pro Display", sans-serif', maxWidth: 390 }}>
      <div className="flex justify-between items-center px-6 pt-4 pb-1">
        <span className="text-[13px] font-semibold" style={{ color: C.text }}>9:41</span>
        <div className="flex gap-1 items-center text-xs" style={{ color: C.muted }}>●●● WiFi 🔋</div>
      </div>
      <div className="px-5 pt-3 pb-5">
        <h1 className="text-[32px] font-black tracking-tight" style={{ color: C.purple }}>Partner Sync</h1>
      </div>

      {/* Account pill */}
      <div className="mx-5 mb-4 px-4 py-3 rounded-2xl flex items-center gap-3" style={{ background: C.surface, boxShadow: C.shadow }}>
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-xl" style={{ background: `linear-gradient(135deg, ${C.purpleMid}, #B8A9F0)` }}>👩</div>
        <span className="flex-1 text-[14px] font-bold" style={{ color: C.text }}>Sarah</span>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: C.mint }} />
          <span className="text-[12px] font-medium" style={{ color: C.muted }}>2m ago</span>
        </div>
      </div>

      {/* Pending card */}
      <div className="mx-5 rounded-3xl overflow-hidden" style={{ background: C.surface, boxShadow: C.shadow }}>
        {/* Warm gold header */}
        <div className="px-5 pt-7 pb-6 flex flex-col items-center" style={{ background: `linear-gradient(160deg, rgba(233,196,106,0.18) 0%, rgba(244,132,95,0.10) 100%)` }}>
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl mb-4" style={{ background: `linear-gradient(135deg, ${C.gold}, #F9D987)` }}>
            ⏳
          </div>
          <h2 className="text-[18px] font-black" style={{ color: C.purple }}>Invite sent!</h2>
          <p className="text-[13px] text-center mt-1" style={{ color: C.muted }}>Waiting for nick@example.com to accept</p>
        </div>

        <div className="p-5 flex flex-col gap-4">
          {/* Partnership ID */}
          <div className="py-4 rounded-2xl flex flex-col items-center" style={{ background: C.bg }}>
            <span className="text-[11px] font-bold uppercase tracking-widest mb-1.5" style={{ color: C.muted }}>Partnership ID</span>
            <span className="text-[26px] font-black font-mono tracking-wider" style={{ color: C.purple }}>CFD4·2170</span>
            <span className="text-[11px] mt-1" style={{ color: C.muted }}>Share this with your partner to link manually</span>
          </div>

          <button className="w-full py-3.5 rounded-2xl text-[14px] font-bold flex items-center justify-center gap-2" style={{ background: `rgba(123,113,194,0.12)`, color: C.purpleMid }}>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
            Check status
          </button>

          <button className="text-center text-[13px] font-medium" style={{ color: C.muted }}>Cancel invite</button>
        </div>
      </div>
    </div>
  )
}
