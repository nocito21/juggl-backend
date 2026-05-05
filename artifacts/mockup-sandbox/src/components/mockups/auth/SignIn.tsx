export function SignIn() {
  return (
    <div className="min-h-screen bg-white flex flex-col" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif', maxWidth: 390 }}>
      {/* Status bar */}
      <div className="flex justify-between items-center px-6 pt-3 pb-1">
        <span className="text-sm font-semibold">9:41</span>
        <div className="flex gap-1 items-center">
          <span className="text-xs">●●●</span>
          <span className="text-xs">WiFi</span>
          <span className="text-xs">🔋</span>
        </div>
      </div>

      {/* Nav bar */}
      <div className="flex justify-between items-center px-5 py-2 border-b border-gray-100">
        <button className="text-sm font-medium" style={{ color: '#2A9D8F' }}>Cancel</button>
        <div />
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Header */}
        <div className="flex flex-col items-center pt-8 pb-7 px-6">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mb-3" style={{ background: 'linear-gradient(135deg, #E76F51, #E9C46A)' }}>
            <span className="text-3xl">🎯</span>
          </div>
          <h1 className="text-3xl font-black" style={{ color: '#1B2A4A' }}>Juggl</h1>
          <p className="text-sm text-gray-500 mt-1 text-center">Sign in to sync your tasks</p>
        </div>

        {/* Mode toggle */}
        <div className="mx-6 mb-6 bg-gray-100 rounded-xl p-0.5 flex">
          <button className="flex-1 py-2 rounded-[10px] text-sm font-semibold text-white" style={{ background: '#2A9D8F' }}>Sign In</button>
          <button className="flex-1 py-2 rounded-[10px] text-sm font-semibold text-gray-500">Sign Up</button>
        </div>

        {/* Fields */}
        <div className="px-6 space-y-4">
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Email</label>
            <div className="mt-1.5 px-3.5 py-3 bg-gray-100 rounded-xl text-sm text-gray-400 border border-gray-200">
              you@example.com
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Password</label>
            <div className="mt-1.5 px-3.5 py-3 bg-gray-100 rounded-xl text-sm flex justify-between items-center border border-gray-200">
              <span className="text-gray-400">6+ characters</span>
              <span className="text-gray-400 text-base">👁</span>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="px-6 mt-6">
          <button className="w-full py-3.5 rounded-2xl text-white font-bold text-base" style={{ background: '#2A9D8F' }}>
            Sign In
          </button>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-400 mt-4 px-8">
          Your tasks are encrypted in transit and stored securely.
        </p>
      </div>
    </div>
  )
}
