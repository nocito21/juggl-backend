export function SignUp() {
  const emojis = ["👩", "👨", "👧", "👦", "👵", "👴", "🧑", "👤", "🦸", "🧠", "💪", "🌟", "🎯", "🚀", "🌻", "🦋"]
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
      <div className="flex justify-between items-center px-5 py-2 border-b border-gray-100">
        <button className="text-sm font-medium" style={{ color: '#2A9D8F' }}>Cancel</button>
        <div />
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="flex flex-col items-center pt-8 pb-7 px-6">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mb-3" style={{ background: 'linear-gradient(135deg, #E76F51, #E9C46A)' }}>
            <span className="text-3xl">🎯</span>
          </div>
          <h1 className="text-3xl font-black" style={{ color: '#1B2A4A' }}>Juggl</h1>
          <p className="text-sm text-gray-500 mt-1 text-center">Create your account to sync & share tasks</p>
        </div>

        {/* Mode toggle */}
        <div className="mx-6 mb-6 bg-gray-100 rounded-xl p-0.5 flex">
          <button className="flex-1 py-2 rounded-[10px] text-sm font-semibold text-gray-500">Sign In</button>
          <button className="flex-1 py-2 rounded-[10px] text-sm font-semibold text-white" style={{ background: '#2A9D8F' }}>Sign Up</button>
        </div>

        <div className="px-6 space-y-4">
          {/* Name */}
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Your name</label>
            <div className="mt-1.5 px-3.5 py-3 bg-gray-100 rounded-xl text-sm border border-gray-200">
              <span className="font-medium text-gray-800">Sarah</span>
            </div>
          </div>
          {/* Email */}
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Email</label>
            <div className="mt-1.5 px-3.5 py-3 bg-gray-100 rounded-xl text-sm text-gray-400 border border-gray-200">
              you@example.com
            </div>
          </div>
          {/* Password */}
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Password</label>
            <div className="mt-1.5 px-3.5 py-3 bg-gray-100 rounded-xl text-sm flex justify-between items-center border border-gray-200">
              <span className="text-gray-800">••••••••</span>
              <span className="text-gray-400 text-base">👁</span>
            </div>
          </div>
          {/* Emoji */}
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Your emoji</label>
            <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
              {emojis.map((e, i) => (
                <div
                  key={e}
                  className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-2xl"
                  style={{
                    background: i === 0 ? 'rgba(42,157,143,0.15)' : '#f3f4f6',
                    border: i === 0 ? '2px solid #2A9D8F' : '2px solid transparent'
                  }}
                >
                  {e}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="px-6 mt-5">
          <button className="w-full py-3.5 rounded-2xl text-white font-bold text-base" style={{ background: '#2A9D8F' }}>
            Create Account
          </button>
        </div>
        <p className="text-center text-xs text-gray-400 mt-4 px-8 pb-8">
          Your tasks are encrypted in transit and stored securely.
        </p>
      </div>
    </div>
  )
}
