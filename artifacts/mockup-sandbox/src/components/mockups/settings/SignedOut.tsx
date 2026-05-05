function SettingsCard({ emoji, title, subtitle, color }: { emoji?: string; icon?: string; title: string; subtitle: string; color: string }) {
  return (
    <div className="mx-6 mb-4 p-3 rounded-xl flex items-center gap-3" style={{ background: `${color}12`, border: `1px solid ${color}30` }}>
      {emoji && <span className="text-2xl">{emoji}</span>}
      <div className="flex-1">
        <div className="text-sm font-semibold text-gray-900">{title}</div>
        <div className="text-xs text-gray-500">{subtitle}</div>
      </div>
      <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
    </div>
  )
}

export function SignedOut() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif', maxWidth: 390 }}>
      <div className="flex justify-between items-center px-6 pt-3 pb-1">
        <span className="text-sm font-semibold">9:41</span>
        <div className="flex gap-1 items-center text-xs">●●● WiFi 🔋</div>
      </div>
      <div className="overflow-y-auto">
        <div className="flex justify-between items-center px-6 pt-2 pb-4">
          <h1 className="text-3xl font-black" style={{ color: '#1B2A4A' }}>Settings</h1>
          <div className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center text-gray-400">✕</div>
        </div>

        {/* Pro section */}
        <div className="mx-6 mb-4 p-3 rounded-xl" style={{ background: 'rgba(42,157,143,0.08)' }}>
          <div className="text-sm font-semibold text-gray-700">Upgrade to Juggl Pro</div>
          <div className="text-xs text-gray-500 mb-2">Unlock advanced features</div>
          <button className="w-full py-2 rounded-xl text-white text-xs font-bold" style={{ background: '#2A9D8F' }}>Learn more</button>
        </div>

        {/* Cloud Account — SIGNED OUT */}
        <button className="mx-6 mb-4 p-3 rounded-xl flex items-center gap-3 w-[calc(100%-48px)]" style={{ background: 'rgba(42,157,143,0.06)', border: '1px solid rgba(42,157,143,0.2)' }}>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'rgba(42,157,143,0.12)' }}>
            <svg className="w-5 h-5" style={{ color: '#2A9D8F' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
          </div>
          <div className="flex-1 text-left">
            <div className="text-sm font-semibold text-gray-900">Sign in to sync & share</div>
            <div className="text-xs text-gray-500">Back up tasks, link with your partner</div>
          </div>
          <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>

        <SettingsCard emoji="🤝" title="Partner Sync" subtitle="Share tasks with your co-parent" color="#2A9D8F" />
        <SettingsCard emoji="📊" title="Weekly Summary" subtitle="View your productivity insights" color="#E9C46A" />
        <SettingsCard emoji="📋" title="Task Templates" subtitle="Quick start with templates" color="#E76F51" />
        <SettingsCard emoji="📈" title="Family Workload" subtitle="See who's doing what" color="#264653" />

        <div className="px-6 pt-2 pb-1">
          <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">People</div>
        </div>
        <div className="mx-6 bg-gray-100 rounded-xl divide-y divide-gray-200">
          {[{ e: "👩", n: "Sarah (you)", r: "Family + Personal" }, { e: "👨", n: "Nick", r: "Business" }].map(m => (
            <div key={m.n} className="flex items-center gap-3 px-4 py-3">
              <span className="text-xl">{m.e}</span>
              <div>
                <div className="text-sm font-semibold">{m.n}</div>
                <div className="text-xs text-gray-500">{m.r}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
