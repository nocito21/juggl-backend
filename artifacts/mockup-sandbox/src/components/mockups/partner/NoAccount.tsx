export function NoAccount() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif', maxWidth: 390 }}>
      <div className="flex justify-between items-center px-6 pt-3 pb-1">
        <span className="text-sm font-semibold">9:41</span>
        <div className="flex gap-1 items-center text-xs">●●● WiFi 🔋</div>
      </div>
      <div className="px-6 pt-4 pb-4">
        <h1 className="text-3xl font-black" style={{ color: '#1B2A4A' }}>Partner Sync</h1>
      </div>

      <div className="mx-6 p-5 rounded-2xl flex flex-col items-center gap-4" style={{ background: 'rgba(42,157,143,0.07)', border: '1px solid rgba(42,157,143,0.2)' }}>
        <div className="text-4xl">🔐</div>
        <div className="text-center">
          <div className="text-base font-bold text-gray-900 mb-1">Sign in to use Partner Sync</div>
          <div className="text-sm text-gray-500 leading-relaxed">Create a free account to share tasks with your co-parent in real time.</div>
        </div>
        <button className="w-full py-3.5 rounded-xl text-white text-sm font-bold" style={{ background: '#2A9D8F' }}>
          Sign In or Create Account
        </button>
      </div>
    </div>
  )
}
