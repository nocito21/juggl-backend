export function Linked() {
  const tasks = [
    { emoji: "🏠", text: "School pickup", time: "3:00 PM", date: "Today", done: false },
    { emoji: "💪", text: "Yoga class", time: "1:00 PM", date: "Today", done: true },
    { emoji: "🏠", text: "Library storytime", time: "10:30 AM", date: "Tomorrow", done: false },
  ]
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif', maxWidth: 390 }}>
      <div className="flex justify-between items-center px-6 pt-3 pb-1">
        <span className="text-sm font-semibold">9:41</span>
        <div className="flex gap-1 items-center text-xs">●●● WiFi 🔋</div>
      </div>
      <div className="px-6 pt-4 pb-3">
        <h1 className="text-3xl font-black" style={{ color: '#1B2A4A' }}>Partner Sync</h1>
      </div>

      {/* Account badge */}
      <div className="mx-6 mb-3 px-3.5 py-2.5 bg-gray-100 rounded-xl flex items-center gap-2">
        <span className="text-lg">👩</span>
        <span className="text-sm font-semibold text-gray-800">Sarah</span>
        <div className="flex-1" />
        <div className="flex items-center gap-1">
          <svg className="w-3 h-3" style={{ color: '#2A9D8F' }} fill="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          <span className="text-xs text-gray-500">2m ago</span>
        </div>
      </div>

      {/* Partner card */}
      <div className="mx-6 mb-3 p-3 rounded-xl flex items-center gap-3" style={{ background: 'rgba(42,157,143,0.08)', border: '1px solid rgba(42,157,143,0.25)' }}>
        <span className="text-3xl">👨</span>
        <div className="flex-1">
          <div className="text-sm font-bold text-gray-900">Nick</div>
          <div className="text-xs text-gray-500">nick@example.com</div>
        </div>
        <div className="flex items-center gap-1">
          <svg className="w-4 h-4" style={{ color: '#2A9D8F' }} fill="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          <span className="text-xs font-semibold" style={{ color: '#2A9D8F' }}>Linked</span>
        </div>
        <button className="ml-2">
          <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" /></svg>
        </button>
      </div>

      {/* Sync button */}
      <div className="mx-6 mb-3">
        <button className="w-full py-3 rounded-xl text-white text-sm font-bold flex items-center justify-center gap-2" style={{ background: '#2A9D8F' }}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
          Sync Now · 2m ago
        </button>
      </div>

      {/* Tabs */}
      <div className="mx-6 mb-3 bg-gray-100 rounded-xl p-0.5 flex">
        <button className="flex-1 py-1.5 rounded-[10px] text-xs font-semibold text-white" style={{ background: '#2A9D8F' }}>From Nick</button>
        <button className="flex-1 py-1.5 rounded-[10px] text-xs font-semibold text-gray-500">Assigned to Nick</button>
      </div>

      {/* Tasks */}
      <div className="mx-6 bg-gray-100 rounded-2xl divide-y divide-gray-200 overflow-hidden">
        {tasks.map(t => (
          <div key={t.text} className="flex items-center gap-3 px-4 py-3">
            <span className="text-lg w-6 text-center">{t.emoji}</span>
            <div className="flex-1">
              <div className={`text-sm font-semibold ${t.done ? 'line-through text-gray-400' : 'text-gray-900'}`}>{t.text}</div>
              <div className="text-xs text-gray-500">{t.time} · {t.date}</div>
            </div>
            {t.done
              ? <svg className="w-5 h-5" style={{ color: '#2A9D8F' }} fill="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              : <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
            }
          </div>
        ))}
      </div>
    </div>
  )
}
