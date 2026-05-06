const C = {
  bg: "#F5F8F6", surface: "#FFFFFF", forest: "#3D6B58", green: "#4D8B6F",
  sage: "#8BBF9F", paleGreen: "#D6EDE3", text: "#2D4438", muted: "#8B9E96",
  border: "rgba(44,74,62,0.10)", shadow: "0 6px 28px rgba(44,74,62,0.12)",
}

const emojis = ["🌿","🌸","🦋","🌟","🎯","🚀","🌻","💪","🎈","🦁","🌈","⭐"]

export function SignUp() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: C.bg, fontFamily: '-apple-system, "SF Pro Display", sans-serif', maxWidth: 390 }}>
      <div className="flex justify-between items-center px-6 pt-4 pb-1">
        <span className="text-[13px] font-semibold" style={{ color: C.text }}>9:41</span>
        <div className="text-[12px]" style={{ color: C.muted }}>●●● WiFi 🔋</div>
      </div>
      <div className="flex justify-end px-5 py-2">
        <button className="text-[13px] font-semibold px-4 py-1.5 rounded-full" style={{ color: C.green, background: C.paleGreen }}>Cancel</button>
      </div>

      <div className="flex flex-col items-center pt-5 pb-6 px-8">
        <div className="w-16 h-16 rounded-[22px] flex items-center justify-center mb-4" style={{
          background: `linear-gradient(145deg, ${C.sage}, #B8DFC8)`,
          boxShadow: `0 10px 28px rgba(139,191,159,0.35)`
        }}>
          <span className="text-3xl">✨</span>
        </div>
        <h1 className="text-[24px] font-black tracking-tight mb-1" style={{ color: C.forest }}>Create your account</h1>
        <p className="text-[12px] text-center" style={{ color: C.muted }}>Sync tasks and share with your co-parent</p>
      </div>

      <div className="mx-5 rounded-3xl p-5 flex flex-col gap-4" style={{ background: C.surface, boxShadow: C.shadow }}>
        <div className="flex p-1 rounded-2xl" style={{ background: C.bg }}>
          <button className="flex-1 py-2.5 rounded-xl text-[13px] font-semibold" style={{ color: C.muted }}>Sign In</button>
          <button className="flex-1 py-2.5 rounded-xl text-[13px] font-bold text-white" style={{ background: `linear-gradient(135deg, ${C.forest}, ${C.green})` }}>Sign Up</button>
        </div>

        {/* Name */}
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-widest mb-2" style={{ color: C.muted }}>Your name</div>
          <div className="px-4 py-3.5 rounded-2xl" style={{ background: C.bg, border: `1.5px solid ${C.border}` }}>
            <span className="text-[14px]" style={{ color: C.text }}>Sarah</span>
          </div>
        </div>

        {/* Email */}
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-widest mb-2" style={{ color: C.muted }}>Email</div>
          <div className="px-4 py-3.5 rounded-2xl" style={{ background: C.bg, border: `1.5px solid ${C.border}` }}>
            <span className="text-[14px]" style={{ color: C.muted }}>you@example.com</span>
          </div>
        </div>

        {/* Password */}
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-widest mb-2" style={{ color: C.muted }}>Password</div>
          <div className="flex items-center px-4 py-3.5 rounded-2xl" style={{ background: C.bg, border: `1.5px solid ${C.border}` }}>
            <span className="flex-1 text-[14px]" style={{ color: C.text }}>••••••••</span>
            <span style={{ color: C.muted }}>○</span>
          </div>
        </div>

        {/* Emoji picker */}
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-widest mb-2" style={{ color: C.muted }}>Pick your emoji</div>
          <div className="flex gap-2 flex-wrap">
            {emojis.map((e, i) => (
              <div key={e} className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                style={{
                  background: i === 0 ? C.paleGreen : C.bg,
                  border: i === 0 ? `2px solid ${C.sage}` : `1.5px solid ${C.border}`,
                }}>
                {e}
              </div>
            ))}
          </div>
        </div>

        <button className="w-full py-4 rounded-2xl text-white text-[14px] font-bold" style={{
          background: `linear-gradient(135deg, ${C.forest}, ${C.green})`,
          boxShadow: `0 8px 24px rgba(44,74,62,0.28)`
        }}>
          Create Account
        </button>
        <p className="text-center text-[12px]" style={{ color: C.muted }}>🔒 Encrypted and stored securely</p>
      </div>
    </div>
  )
}
