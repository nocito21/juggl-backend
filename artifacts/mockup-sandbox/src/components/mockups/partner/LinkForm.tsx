export function LinkForm() {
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

      {/* Link form */}
      <div className="mx-6 p-4 bg-gray-100 rounded-2xl">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg">🤝</span>
          <span className="text-sm font-bold text-gray-900">Link Your Partner</span>
        </div>
        <p className="text-xs text-gray-500 mb-3 leading-relaxed">Enter your partner's email. They'll get an invite to link accounts and start sharing tasks.</p>
        <div className="px-3.5 py-3 bg-white rounded-xl text-sm border border-gray-200 mb-3">
          <span className="text-gray-800 font-medium">nick@example.com</span>
        </div>
        <button className="w-full py-3 rounded-xl text-white text-sm font-bold flex items-center justify-center gap-2" style={{ background: '#2A9D8F' }}>
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
          Send Invite
        </button>
      </div>
    </div>
  )
}
