const C = { bg: "#F8F4EF", surface: "#FFFFFF", purple: "#3D3568", purpleMid: "#7B71C2", orange: "#F4845F", mint: "#5BBFB5", text: "#2D2B3D", muted: "#9896A8", border: "rgba(61,53,104,0.08)", shadow: "0 4px 28px rgba(61,53,104,0.10)" }

const tasks = [
  { emoji: "🏠", text: "School pickup", sub: "3:00 PM · Today", done: false },
  { emoji: "💪", text: "Yoga class", sub: "1:00 PM · Today", done: true },
  { emoji: "🏠", text: "Library storytime", sub: "10:30 AM · Tomorrow", done: false },
]

export function Linked() {
  return (
    <div className="min-h-screen" style={{ background: C.bg, fontFamily: '-apple-system, "SF Pro Display", sans-serif', maxWidth: 390 }}>
      <div className="flex justify-between items-center px-6 pt-4 pb-1">
        <span className="text-[13px] font-semibold" style={{ color: C.text }}>9:41</span>
        <div className="flex gap-1 items-center text-xs" style={{ color: C.muted }}>●●● WiFi 🔋</div>
      </div>
      <div className="px-5 pt-3 pb-4">
        <h1 className="text-[32px] font-black tracking-tight" style={{ color: C.purple }}>Partner Sync</h1>
      </div>

      {/* Account pill */}
      <div className="mx-5 mb-3 px-4 py-3 rounded-2xl flex items-center gap-3" style={{ background: C.surface, boxShadow: C.shadow }}>
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-lg" style={{ background: `linear-gradient(135deg, ${C.purpleMid}, #B8A9F0)` }}>👩</div>
        <span className="flex-1 text-[13px] font-bold" style={{ color: C.text }}>Sarah</span>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: C.mint }} />
          <span className="text-[11px]" style={{ color: C.muted }}>2m ago</span>
        </div>
      </div>

      {/* Partner card */}
      <div className="mx-5 mb-3 p-4 rounded-2xl" style={{ background: `linear-gradient(135deg, rgba(91,191,181,0.12), rgba(123,113,194,0.10))`, border: `1.5px solid rgba(91,191,181,0.25)` }}>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl" style={{ background: C.surface }}>👨</div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[16px] font-black" style={{ color: C.purple }}>Nick</span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full text-white" style={{ background: C.mint }}>Linked</span>
            </div>
            <span className="text-[12px]" style={{ color: C.muted }}>nick@example.com</span>
          </div>
          <button style={{ color: C.muted }}>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><circle cx="12" cy="5" r="1" strokeWidth={2}/><circle cx="12" cy="12" r="1" strokeWidth={2}/><circle cx="12" cy="19" r="1" strokeWidth={2}/></svg>
          </button>
        </div>
      </div>

      {/* Sync button */}
      <div className="mx-5 mb-4">
        <button className="w-full py-3.5 rounded-2xl text-[14px] font-bold flex items-center justify-center gap-2 text-white" style={{
          background: `linear-gradient(135deg, ${C.mint}, #3DA89F)`,
          boxShadow: `0 8px 24px rgba(91,191,181,0.35)`
        }}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
          Sync Now · 2m ago
        </button>
      </div>

      {/* Tabs */}
      <div className="mx-5 mb-3 p-1 rounded-2xl flex" style={{ background: C.surface, boxShadow: C.shadow }}>
        <button className="flex-1 py-2.5 rounded-xl text-[13px] font-bold text-white" style={{ background: `linear-gradient(135deg, ${C.purple}, ${C.purpleMid})` }}>From Nick</button>
        <button className="flex-1 py-2.5 rounded-xl text-[13px] font-semibold" style={{ color: C.muted }}>To Nick</button>
      </div>

      {/* Tasks */}
      <div className="mx-5 rounded-2xl overflow-hidden" style={{ background: C.surface, boxShadow: C.shadow }}>
        {tasks.map((t, i) => (
          <div key={t.text} className="flex items-center gap-3.5 px-4 py-3.5" style={{ borderBottom: i < tasks.length - 1 ? `1px solid rgba(61,53,104,0.06)` : 'none' }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: C.bg }}>{t.emoji}</div>
            <div className="flex-1">
              <div className={`text-[14px] font-semibold ${t.done ? 'line-through' : ''}`} style={{ color: t.done ? C.muted : C.text }}>{t.text}</div>
              <div className="text-[11px]" style={{ color: C.muted }}>{t.sub}</div>
            </div>
            <div className="w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0" style={{ borderColor: t.done ? C.mint : 'rgba(61,53,104,0.2)', background: t.done ? C.mint : 'transparent' }}>
              {t.done && <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
