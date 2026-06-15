import { useState } from "react";
import { API } from "../api/api";

const S = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #fff5f9 0%, #e0f2fe 50%, #fff5f9 100%)",
    padding: "40px 20px",
    position: "relative",
    overflow: "hidden",
  },
  blob1: {
    position: "absolute", width: 600, height: 600, borderRadius: "50%",
    top: -200, right: -200,
    background: "radial-gradient(circle, rgba(56,189,248,0.14) 0%, transparent 70%)",
    pointerEvents: "none",
  },
  blob2: {
    position: "absolute", width: 400, height: 400, borderRadius: "50%",
    bottom: -100, left: -100,
    background: "radial-gradient(circle, rgba(244,114,182,0.12) 0%, transparent 70%)",
    pointerEvents: "none",
  },
  wrap: {
    display: "flex", gap: 0, maxWidth: 920, width: "100%",
    borderRadius: 28, overflow: "hidden",
    boxShadow: "0 40px 100px rgba(0,0,0,0.6), 0 0 0 1px rgba(56,189,248,0.18)",
    position: "relative", zIndex: 1,
  },
  sidebar: {
    width: 300, flexShrink: 0,
    background: "linear-gradient(160deg, #1a1f35 0%, #0f1629 100%)",
    padding: "48px 32px",
    display: "flex", flexDirection: "column", justifyContent: "center",
    borderRight: "1px solid rgba(56,189,248,0.18)",
  },
  sideIcon: {
    width: 64, height: 64, borderRadius: 18,
    background: "linear-gradient(135deg, #38bdf8, #f472b6)",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 30, marginBottom: 24,
    boxShadow: "0 0 30px rgba(56,189,248,0.4)",
    animation: "float 3s ease-in-out infinite",
  },
  sideTitle: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: 24, fontWeight: 700, color: "var(--text-primary)", marginBottom: 8,
  },
  sideSub: { fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: 36 },
  stepList: { display: "flex", flexDirection: "column", gap: 16 },
  stepItem: {
    display: "flex", alignItems: "flex-start", gap: 12,
  },
  stepNum: {
    width: 26, height: 26, borderRadius: "50%", flexShrink: 0,
    background: "linear-gradient(135deg, rgba(56,189,248,0.5), rgba(244,114,182,0.5))",
    border: "1px solid rgba(56,189,248,0.4)",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 12, fontWeight: 700, color: "#0369a1",
  },
  stepText: { fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5, paddingTop: 3 },
  form: {
    flex: 1,
    background: "rgba(255,255,255,0.9)",
    backdropFilter: "blur(20px)",
    padding: "48px 44px",
  },
  formTitle: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: 24, fontWeight: 700, color: "var(--text-primary)",
    marginBottom: 4,
  },
  formSub: { fontSize: 14, color: "var(--text-secondary)", marginBottom: 32 },
  grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 },
  fieldGroup: { marginBottom: 20 },
  label: {
    display: "block", fontSize: 12, fontWeight: 600,
    color: "var(--text-secondary)", marginBottom: 8, letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  inputWrap: { position: "relative" },
  inputIcon: {
    position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
    fontSize: 15, pointerEvents: "none", opacity: 0.5,
  },
  input: {
    width: "100%", padding: "11px 14px 11px 40px",
    background: "rgba(56,189,248,0.08)",
    border: "1px solid rgba(56,189,248,0.1)",
    borderRadius: 10, color: "var(--text-primary)",
    fontSize: 14, outline: "none", transition: "all 0.2s",
  },
  roleLabel: {
    display: "block", fontSize: 12, fontWeight: 600,
    color: "var(--text-secondary)", marginBottom: 10, letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  roleGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 },
  roleCard: (active, color) => ({
    padding: "16px 14px",
    borderRadius: 12, cursor: "pointer",
    border: `2px solid ${active ? color : "rgba(56,189,248,0.1)"}`,
    background: active ? `${color}22` : "rgba(56,189,248,0.05)",
    transition: "all 0.2s",
    display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
    boxShadow: active ? `0 0 20px ${color}33` : "none",
  }),
  roleCardIcon: { fontSize: 26 },
  roleCardName: (active, color) => ({
    fontSize: 13, fontWeight: 700,
    color: active ? color : "var(--text-secondary)",
    letterSpacing: 0.5,
  }),
  roleCardDesc: { fontSize: 11, color: "var(--text-muted)", textAlign: "center", lineHeight: 1.4 },
  btn: {
    width: "100%", padding: "13px",
    background: "linear-gradient(135deg, #38bdf8, #f472b6)",
    border: "none", borderRadius: 12,
    color: "#fff", fontSize: 15, fontWeight: 700,
    transition: "all 0.2s",
    boxShadow: "0 4px 20px rgba(56,189,248,0.4)",
  },
  error: {
    background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
    borderRadius: 10, padding: "10px 14px",
    color: "#ef4444", fontSize: 13, marginBottom: 16,
    display: "flex", alignItems: "center", gap: 8,
  },
  success: {
    background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)",
    borderRadius: 10, padding: "10px 14px",
    color: "#059669", fontSize: 13, marginBottom: 16,
    display: "flex", alignItems: "center", gap: 8,
  },
  linkRow: {
    textAlign: "center", marginTop: 20,
    fontSize: 14, color: "var(--text-muted)",
  },
  linkBtn: {
    background: "none", border: "none", color: "#38bdf8",
    fontWeight: 600, fontSize: 14, cursor: "pointer",
    textDecoration: "underline", textUnderlineOffset: 3,
  },
};

export default function Register({ onRegistered, goLogin }) {
  const [form, setForm] = useState({ username: "", password: "", email: "", role: "USER" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [focus, setFocus] = useState("");

  const roles = [
    { id: "USER", icon: "👤", name: "User", color: "#0ea5e9", desc: "Browse & shop products" },
    { id: "ADMIN", icon: "👑", name: "Admin", color: "#f59e0b", desc: "Manage users & products" },
  ];

  const steps = [
    "Choose your role: Admin or User",
    "Fill in your account details",
    "Click Register to get started",
  ];

  const iStyle = (field) => ({
    ...S.input,
    borderColor: focus === field ? "rgba(56,189,248,0.6)" : "rgba(56,189,248,0.1)",
    boxShadow: focus === field ? "0 0 0 3px rgba(56,189,248,0.14)" : "none",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password || !form.email) {
      setError("All fields are required."); return;
    }
    if (form.password.length < 4) {
      setError("Password must be at least 4 characters."); return;
    }
    setLoading(true); setError(""); setSuccess("");
    try {
      await API.post("/auth/register", form);
      setSuccess("Account created! Redirecting to login...");
      setTimeout(onRegistered, 1500);
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data || "Registration failed. Try a different username.");
    } finally { setLoading(false); }
  };

  return (
    <div style={S.page}>
      <div style={S.blob1} />
      <div style={S.blob2} />

      <div style={S.wrap} className="fade-in">
        {/* Sidebar */}
        <div style={S.sidebar}>
          <div style={S.sideIcon}>🔍</div>
          <div style={S.sideTitle}>Join SearchSphere</div>
          <div style={S.sideSub}>Create your account and start exploring the platform in minutes.</div>
          <div style={S.stepList}>
            {steps.map((s, i) => (
              <div key={i} style={S.stepItem}>
                <div style={S.stepNum}>{i + 1}</div>
                <div style={S.stepText}>{s}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div style={S.form}>
          <div style={S.formTitle}>Create Account</div>
          <div style={S.formSub}>Fill in the details below to register</div>

          {error && <div style={S.error}><span>⚠️</span> {error}</div>}
          {success && <div style={S.success}><span>✅</span> {success}</div>}

          {/* Role selector */}
          <div style={{ marginBottom: 24 }}>
            <label style={S.roleLabel}>Select Your Role</label>
            <div style={S.roleGrid}>
              {roles.map(r => (
                <div
                  key={r.id}
                  style={S.roleCard(form.role === r.id, r.color)}
                  onClick={() => setForm({ ...form, role: r.id })}
                >
                  <div style={S.roleCardIcon}>{r.icon}</div>
                  <div style={S.roleCardName(form.role === r.id, r.color)}>{r.name}</div>
                  <div style={S.roleCardDesc}>{r.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div style={S.grid2}>
              <div style={S.fieldGroup}>
                <label style={S.label}>Username</label>
                <div style={S.inputWrap}>
                  <span style={S.inputIcon}>👤</span>
                  <input
                    style={iStyle("username")}
                    placeholder="Username"
                    value={form.username}
                    onChange={e => setForm({ ...form, username: e.target.value })}
                    onFocus={() => setFocus("username")}
                    onBlur={() => setFocus("")}
                  />
                </div>
              </div>
              <div style={S.fieldGroup}>
                <label style={S.label}>Email</label>
                <div style={S.inputWrap}>
                  <span style={S.inputIcon}>📧</span>
                  <input
                    type="email"
                    style={iStyle("email")}
                    placeholder="Email address"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    onFocus={() => setFocus("email")}
                    onBlur={() => setFocus("")}
                  />
                </div>
              </div>
            </div>

            <div style={S.fieldGroup}>
              <label style={S.label}>Password</label>
              <div style={S.inputWrap}>
                <span style={S.inputIcon}>🔒</span>
                <input
                  type="password"
                  style={iStyle("password")}
                  placeholder="Create a password (min 4 chars)"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  onFocus={() => setFocus("password")}
                  onBlur={() => setFocus("")}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{ ...S.btn, opacity: loading ? 0.7 : 1 }}
              onMouseEnter={e => { if (!loading) e.target.style.boxShadow = "0 8px 30px rgba(56,189,248,0.6)"; }}
              onMouseLeave={e => { e.target.style.boxShadow = "0 4px 20px rgba(56,189,248,0.4)"; }}
            >
              {loading ? "Creating Account..." : `Register as ${form.role === "ADMIN" ? "Admin 👑" : "User 👤"}`}
            </button>
          </form>

          <div style={S.linkRow}>
            Already have an account?{" "}
            <button style={S.linkBtn} onClick={goLogin}>Sign in</button>
          </div>
        </div>
      </div>
    </div>
  );
}
