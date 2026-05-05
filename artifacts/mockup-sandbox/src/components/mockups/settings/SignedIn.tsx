function SettingsCard({ emoji, title, subtitle, color }: { emoji?: string; title: string; subtitle: string; color: string }) {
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

export function SignedIn() {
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

        {/* Pro */}
        <div className="mx-6 mb-4 px-5 py-3 rounded-xl flex items-center gap-2" style={{ background: 'rgba(42,157,143,0.1)' }}>
          <span className="text-sm font-semibold text-gray-800">Juggl Pro</span>
          <span className="text-sm font-bold" style={{ color: '#2A9D8F' }}>✓</span>
        </div>

        {/* Cloud Account — SIGNED IN */}
        <div className="mx-6 mb-4 px-3.5 py-3 rounded-xl bg-gray-100 flex items-center gap-3">
          <span className="text-2xl">👩</span>
          <div className="flex-1">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-semibold">Sarah</span>
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#2A9D8F' }} />
            </div>
            <div className="text-xs text-gray-500 flex items-center gap-1">
              <svg className="w-3 h-3" style={{ color: '#2A9D8F' }} fill="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              Last synced 2m ago
            </div>
          </div>
          <button className="px-2.5 py-1 rounded-lg text-xs font-semibold" style={{ background: 'rgba(231,111,81,0.1)', color: '#E76F51' }}>
            Sign Out
          </button>
        </div>

        <SettingsCard emoji="🤝" title="Partner Sync" subtitle="Linked with Nick ✓" color="#2A9D8F" />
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
