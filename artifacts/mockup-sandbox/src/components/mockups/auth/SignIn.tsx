// NotebookLM × Headspace — warm cream bg, deep purple primary, soft orange accent
const C = {
  bg: "#F8F4EF",
  surface: "#FFFFFF",
  purple: "#3D3568",
  purpleMid: "#7B71C2",
  orange: "#F4845F",
  mint: "#5BBFB5",
  text: "#2D2B3D",
  muted: "#9896A8",
  border: "rgba(61,53,104,0.09)",
  shadow: "0 4px 28px rgba(61,53,104,0.10)",
}

function Field({ label, placeholder, type = "text", value }: { label: string; placeholder: string; type?: string; value?: string }) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: C.muted }}>{label}</div>
      <div className="flex items-center px-4 py-3.5 rounded-2xl" style={{ background: C.surface, border: `1.5px solid ${C.border}`, boxShadow: "0 2px 8px rgba(61,53,104,0.05)" }}>
        <span className="flex-1 text-sm" style={{ color: value ? C.text : C.muted }}>{value || placeholder}</span>
        {type === "password" && <span className="text-base" style={{ color: C.muted }}>◡</span>}
      </div>
    </div>
  )
}

export function SignIn() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: C.bg, fontFamily: '-apple-system, "SF Pro Display", sans-serif', maxWidth: 390 }}>
      {/* Status bar */}
      <div className="flex justify-between items-center px-6 pt-4 pb-1">
        <span className="text-[13px] font-semibold" style={{ color: C.text }}>9:41</span>
        <div className="flex gap-1 items-center text-xs" style={{ color: C.muted }}>●●● WiFi 🔋</div>
      </div>

      {/* Nav */}
      <div className="flex justify-end px-5 py-2">
        <button className="text-sm font-semibold px-4 py-1.5 rounded-full" style={{ color: C.purpleMid, background: "rgba(123,113,194,0.10)" }}>Cancel</button>
      </div>

      {/* Hero */}
      <div className="flex flex-col items-center pt-6 pb-8 px-8">
        <div className="w-20 h-20 rounded-[28px] flex items-center justify-center mb-5" style={{
          background: `linear-gradient(135deg, ${C.orange}, #F9C784)`,
          boxShadow: `0 12px 32px rgba(244,132,95,0.35)`
        }}>
          <span className="text-4xl">🎯</span>
        </div>
        <h1 className="text-4xl font-black tracking-tight mb-2" style={{ color: C.purple }}>Juggl</h1>
        <p className="text-sm text-center leading-relaxed" style={{ color: C.muted }}>Sign in to sync your tasks across all your devices</p>
      </div>

      {/* Card */}
      <div className="mx-5 rounded-3xl p-5 flex flex-col gap-4" style={{ background: C.surface, boxShadow: C.shadow }}>
        {/* Mode toggle */}
        <div className="flex p-1 rounded-2xl" style={{ background: C.bg }}>
          <button className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white" style={{ background: `linear-gradient(135deg, ${C.purple}, ${C.purpleMid})` }}>Sign In</button>
          <button className="flex-1 py-2.5 rounded-xl text-sm font-semibold" style={{ color: C.muted }}>Sign Up</button>
        </div>

        <Field label="Email" placeholder="you@example.com" />
        <Field label="Password" placeholder="6+ characters" type="password" />

        <button className="w-full py-4 rounded-2xl text-white text-sm font-bold mt-1" style={{
          background: `linear-gradient(135deg, ${C.purple}, ${C.purpleMid})`,
          boxShadow: `0 8px 24px rgba(61,53,104,0.30)`
        }}>
          Sign In
        </button>

        <p className="text-center text-xs leading-relaxed" style={{ color: C.muted }}>
          🔒 Your tasks are encrypted and stored securely
        </p>
      </div>
    </div>
  )
}
