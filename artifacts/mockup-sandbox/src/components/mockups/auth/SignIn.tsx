const C = {
  bg: "#F5F8F6",
  surface: "#FFFFFF",
  forest: "#2C4A3E",
  green: "#4D8B6F",
  sage: "#8BBF9F",
  paleGreen: "#D6EDE3",
  text: "#1C2B25",
  muted: "#8B9E96",
  border: "rgba(44,74,62,0.10)",
  shadow: "0 2px 20px rgba(44,74,62,0.07)",
  shadowMd: "0 6px 28px rgba(44,74,62,0.12)",
}

function Field({ label, placeholder, type = "text", value }: { label: string; placeholder: string; type?: string; value?: string }) {
  return (
    <div>
      <div className="text-[11px] font-semibold uppercase tracking-widest mb-2" style={{ color: C.muted }}>{label}</div>
      <div className="flex items-center px-4 py-3.5 rounded-2xl" style={{ background: C.bg, border: `1.5px solid ${C.border}` }}>
        <span className="flex-1 text-[14px]" style={{ color: value ? C.text : C.muted }}>{value || placeholder}</span>
        {type === "password" && <span className="text-[16px]" style={{ color: C.muted }}>○</span>}
      </div>
    </div>
  )
}

export function SignIn() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: C.bg, fontFamily: '-apple-system, "SF Pro Display", sans-serif', maxWidth: 390 }}>
      <div className="flex justify-between items-center px-6 pt-4 pb-1">
        <span className="text-[13px] font-semibold" style={{ color: C.text }}>9:41</span>
        <div className="text-[12px]" style={{ color: C.muted }}>●●● WiFi 🔋</div>
      </div>

      <div className="flex justify-end px-5 py-2">
        <button className="text-[13px] font-semibold px-4 py-1.5 rounded-full" style={{ color: C.green, background: C.paleGreen }}>Cancel</button>
      </div>

      {/* Hero */}
      <div className="flex flex-col items-center pt-8 pb-10 px-8">
        <div className="w-20 h-20 rounded-[26px] flex items-center justify-center mb-5" style={{
          background: `linear-gradient(145deg, ${C.green}, ${C.sage})`,
          boxShadow: `0 14px 36px rgba(77,139,111,0.28)`
        }}>
          <span className="text-4xl">🌿</span>
        </div>
        <h1 className="text-[38px] font-black tracking-tight mb-2" style={{ color: C.forest }}>Juggl</h1>
        <p className="text-[13px] text-center leading-relaxed" style={{ color: C.muted }}>Sign in to sync your tasks across all your devices</p>
      </div>

      {/* Card */}
      <div className="mx-5 rounded-3xl p-5 flex flex-col gap-4" style={{ background: C.surface, boxShadow: C.shadowMd }}>
        <div className="flex p-1 rounded-2xl" style={{ background: C.bg }}>
          <button className="flex-1 py-2.5 rounded-xl text-[13px] font-bold text-white" style={{ background: `linear-gradient(135deg, ${C.forest}, ${C.green})` }}>Sign In</button>
          <button className="flex-1 py-2.5 rounded-xl text-[13px] font-semibold" style={{ color: C.muted }}>Sign Up</button>
        </div>

        <Field label="Email" placeholder="you@example.com" />
        <Field label="Password" placeholder="6+ characters" type="password" />

        <button className="w-full py-4 rounded-2xl text-white text-[14px] font-bold mt-1" style={{
          background: `linear-gradient(135deg, ${C.forest}, ${C.green})`,
          boxShadow: `0 8px 24px rgba(44,74,62,0.28)`
        }}>
          Sign In
        </button>

        <p className="text-center text-[12px]" style={{ color: C.muted }}>🔒 Encrypted and stored securely</p>
      </div>
    </div>
  )
}
