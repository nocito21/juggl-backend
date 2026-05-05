export function Pending() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif', maxWidth: 390 }}>
      <div className="flex justify-between items-center px-6 pt-3 pb-1">
        <span className="text-sm font-semibold">9:41</span>
        <div className="flex gap-1 items-center text-xs">●●● WiFi 🔋</div>
      </div>
      <div className="px-6 pt-4 pb-4">
        <h1 className="text-3xl font-black" style={{ color: '#1B2A4A' }}>Partner Sync</h1>
      </div>

      {/* Account badge */}
      <div className="mx-6 mb-4 px-3.5 py-2.5 bg-gray-100 rounded-xl flex items-center gap-2">
        <span className="text-lg">👩</span>
        <span className="text-sm font-semibold text-gray-800">Sarah</span>
        <div className="flex-1" />
        <div className="flex items-center gap-1">
          <svg className="w-3 h-3" style={{ color: '#2A9D8F' }} fill="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          <span className="text-xs text-gray-500">Synced 2m ago</span>
        </div>
      </div>

      {/* Pending card */}
      <div className="mx-6 p-5 bg-gray-100 rounded-2xl flex flex-col items-center gap-4">
        <div className="text-4xl">⏳</div>
        <div className="text-center">
          <div className="text-base font-bold text-gray-900 mb-0.5">Invite sent!</div>
          <div className="text-sm text-gray-500">Waiting for nick@example.com to accept.</div>
        </div>

        {/* Partnership ID */}
        <div className="w-full py-3 rounded-xl flex flex-col items-center" style={{ background: 'rgba(42,157,143,0.07)' }}>
          <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Partnership ID</div>
          <div className="text-xl font-black font-mono" style={{ color: '#2A9D8F' }}>CFD42170</div>
        </div>

        <button className="flex items-center gap-1.5 text-sm font-semibold" style={{ color: '#2A9D8F' }}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
          Check status
        </button>
        <button className="text-sm text-gray-400">Cancel invite</button>
      </div>
    </div>
  )
}
