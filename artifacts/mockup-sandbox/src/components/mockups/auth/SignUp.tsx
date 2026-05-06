const C = {
  bg: "#F8F4EF", surface: "#FFFFFF", purple: "#3D3568", purpleMid: "#7B71C2",
  orange: "#F4845F", mint: "#5BBFB5", text: "#2D2B3D", muted: "#9896A8",
  border: "rgba(61,53,104,0.09)", shadow: "0 4px 28px rgba(61,53,104,0.10)",
}

function Field({ label, placeholder, value }: { label: string; placeholder: string; value?: string }) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-widest mb-1.5" style={{ color: C.muted }}>{label}</div>
      <div className="flex items-center px-4 py-3.5 rounded-2xl" style={{ background: C.bg, border: `1.5px solid ${C.border}` }}>
        <span className="flex-1 text-sm" style={{ color: value ? C.text : C.muted }}>{value || placeholder}</span>
      </div>
    </div>
  )
}

const emojis = ["👩","👨","👧","👦","🧑","🦸","🌟","🎯","🚀","🌻","🦋","💪"]

export function SignUp() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: C.bg, fontFamily: '-apple-system, "SF Pro Display", sans-serif', maxWidth: 390 }}>
      <div className="flex justify-between items-center px-6 pt-4 pb-1">
        <span className="text-[13px] font-semibold" style={{ color: C.text }}>9:41</span>
        <div className="flex gap-1 items-center text-xs" style={{ color: C.muted }}>●●● WiFi 🔋</div>
      </div>
      <div className="flex justify-end px-5 py-2">
        <button className="text-sm font-semibold px-4 py-1.5 rounded-full" style={{ color: C.purpleMid, background: "rgba(123,113,194,0.10)" }}>Cancel</button>
      </div>

      {/* Compact hero */}
      <div className="flex flex-col items-center pt-4 pb-5 px-8">
        <div className="w-16 h-16 rounded-[22px] flex items-center justify-center mb-4" style={{
          background: `linear-gradient(135deg, ${C.purpleMid}, #B8A9F0)`,
          boxShadow: `0 10px 28px rgba(123,113,194,0.35)`
        }}>
          <span className="text-3xl">✨</span>
        </div>
        <h1 className="text-2xl font-black tracking-tight mb-1" style={{ color: C.purple }}>Create your account</h1>
        <p className="text-xs text-center" style={{ color: C.muted }}>Sync tasks and share with your co-parent</p>
      </div>

      {/* Card */}
      <div className="mx-5 rounded-3xl p-5 flex flex-col gap-3.5" style={{ background: C.surface, boxShadow: C.shadow }}>
        {/* Mode toggle */}
        <div className="flex p-1 rounded-2xl" style={{ background: C.bg }}>
          <button className="flex-1 py-2.5 rounded-xl text-sm font-semibold" style={{ color: C.muted }}>Sign In</button>
          <button className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white" style={{ background: `linear-gradient(135deg, ${C.purple}, ${C.purpleMid})` }}>Sign Up</button>
        </div>

        <Field label="Your name" placeholder="Sarah" value="Sarah" />
        <Field label="Email" placeholder="you@example.com" />

        {/* Password */}
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest mb-1.5" style={{ color: C.muted }}>Password</div>
          <div className="flex items-center px-4 py-3.5 rounded-2xl" style={{ background: C.bg, border: `1.5px solid ${C.border}` }}>
            <span className="flex-1 text-sm" style={{ color: C.text }}>••••••••</span>
            <span style={{ color: C.muted }}>◡</span>
          </div>
        </div>

        {/* Emoji */}
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: C.muted }}>Your emoji</div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {emojis.map((e, i) => (
              <div key={e} className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                style={{
                  background: i === 0 ? `rgba(61,53,104,0.12)` : C.bg,
                  border: i === 0 ? `2px solid ${C.purpleMid}` : `1.5px solid ${C.border}`,
                }}>
                {e}
              </div>
            ))}
          </div>
        </div>

        <button className="w-full py-4 rounded-2xl text-white text-sm font-bold mt-1" style={{
          background: `linear-gradient(135deg, ${C.purple}, ${C.purpleMid})`,
          boxShadow: `0 8px 24px rgba(61,53,104,0.30)`
        }}>
          Create Account
        </button>
        <p className="text-center text-xs" style={{ color: C.muted }}>🔒 Encrypted and stored securely</p>
      </div>
    </div>
  )
}
