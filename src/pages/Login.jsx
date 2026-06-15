import { useState } from "react";
import { API, saveSession } from "../api/api";

const S = {
  page: {
    minHeight: "100vh",
    display: "flex",
    background: "linear-gradient(135deg, #fff5f9 0%, #e0f2fe 50%, #fff5f9 100%)",
    position: "relative",
    overflow: "hidden",
  },
  blob1: {
    position: "absolute", width: 500, height: 500,
    borderRadius: "50%", top: -100, left: -150,
    background: "radial-gradient(circle, rgba(56,189,248,0.18) 0%, transparent 70%)",
    pointerEvents: "none",
  },
  blob2: {
    position: "absolute", width: 400, height: 400,
    borderRadius: "50%", bottom: -80, right: -100,
    background: "radial-gradient(circle, rgba(244,114,182,0.15) 0%, transparent 70%)",
    pointerEvents: "none",
  },
  blob3: {
    position: "absolute", width: 300, height: 300,
    borderRadius: "50%", top: "40%", right: "25%",
    background: "radial-gradient(circle, rgba(14,165,233,0.1) 0%, transparent 70%)",
    pointerEvents: "none",
  },
  left: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "60px 80px",
    position: "relative",
    zIndex: 1,
  },
  right: {
    width: 480,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px",
    position: "relative",
    zIndex: 1,
  },
  brandRow: {
    display: "flex", alignItems: "center", gap: 14, marginBottom: 48,
  },
  brandIcon: {
    width: 52, height: 52, borderRadius: 14,
    background: "linear-gradient(135deg, #38bdf8, #f472b6)",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 26, boxShadow: "0 0 30px rgba(56,189,248,0.5)",
    animation: "float 3s ease-in-out infinite",
  },
  brandName: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: 28, fontWeight: 700,
    background: "linear-gradient(135deg, #f472b6, #38bdf8)",
    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
  },
  tagline: {
    fontSize: 13, color: "var(--text-muted)", letterSpacing: 2,
    textTransform: "uppercase", marginTop: 2,
  },
  heroTitle: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: 52, fontWeight: 800, lineHeight: 1.1, marginBottom: 20,
    background: "linear-gradient(135deg, #1e293b 0%, #38bdf8 50%, #f472b6 100%)",
    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
  },
  heroSub: {
    fontSize: 17, color: "var(--text-secondary)", lineHeight: 1.7,
    maxWidth: 480, marginBottom: 48,
  },
  featureList: { display: "flex", flexDirection: "column", gap: 16 },
  featureItem: {
    display: "flex", alignItems: "center", gap: 14,
    padding: "14px 20px",
    background: "rgba(56,189,248,0.05)",
    border: "1px solid rgba(244,114,182,0.1)",
    borderRadius: 12,
    backdropFilter: "blur(10px)",
  },
  featureIcon: {
    width: 38, height: 38, borderRadius: 10,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 18, flexShrink: 0,
  },
  featureText: { fontSize: 14, color: "var(--text-secondary)", fontWeight: 500 },
  card: {
    background: "rgba(224,242,254,0.85)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(56,189,248,0.2)",
    borderRadius: 24,
    padding: "44px 40px",
    width: "100%",
    maxWidth: 420,
    boxShadow: "0 25px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(56,189,248,0.12)",
    animation: "fadeIn 0.5s ease",
  },
  cardTitle: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: 26, fontWeight: 700, color: "var(--text-primary)",
    marginBottom: 6, textAlign: "center",
  },
  cardSub: {
    fontSize: 14, color: "var(--text-secondary)",
    textAlign: "center", marginBottom: 32,
  },
  divider: {
    height: 1, background: "linear-gradient(90deg, transparent, rgba(56,189,248,0.3), transparent)",
    marginBottom: 32,
  },
  fieldGroup: { marginBottom: 20 },
  label: {
    display: "block", fontSize: 13, fontWeight: 600,
    color: "var(--text-secondary)", marginBottom: 8, letterSpacing: 0.5,
  },
  inputWrap: { position: "relative" },
  inputIcon: {
    position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
    fontSize: 16, pointerEvents: "none", opacity: 0.5,
  },
  input: {
    width: "100%", padding: "12px 14px 12px 42px",
    background: "rgba(56,189,248,0.08)",
    border: "1px solid rgba(56,189,248,0.12)",
    borderRadius: 12, color: "var(--text-primary)",
    fontSize: 15, outline: "none",
    transition: "all 0.2s",
  },
  btn: {
    width: "100%", padding: "14px",
    background: "linear-gradient(135deg, #38bdf8, #f472b6)",
    border: "none", borderRadius: 12,
    color: "#fff", fontSize: 15, fontWeight: 700,
    letterSpacing: 0.5,
    transition: "all 0.2s",
    boxShadow: "0 4px 20px rgba(56,189,248,0.4)",
    marginTop: 8,
  },
  error: {
    background: "rgba(239,68,68,0.1)",
    border: "1px solid rgba(239,68,68,0.3)",
    borderRadius: 10, padding: "12px 16px",
    color: "#ef4444", fontSize: 13, marginBottom: 20,
    display: "flex", alignItems: "center", gap: 8,
  },
  link: {
    textAlign: "center", marginTop: 24,
    fontSize: 14, color: "var(--text-muted)",
  },
  linkBtn: {
    background: "none", border: "none", color: "#38bdf8",
    fontWeight: 600, fontSize: 14, cursor: "pointer",
    textDecoration: "underline", textUnderlineOffset: 3,
  },
};

export default function Login({ onLogin, goRegister }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [focusField, setFocusField] = useState("");

  const features = [
    { icon: "🛡️", color: "rgba(56,189,248,0.2)", text: "Secure JWT Authentication" },
    { icon: "👑", color: "rgba(245,158,11,0.2)", text: "Role-Based Admin & User Access" },
    { icon: "🛒", color: "rgba(16,185,129,0.2)", text: "Smart Cart & Product Discovery" },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password) { setError("Please fill in all fields"); return; }
    setLoading(true); setError("");
    try {
      const res = await API.post("/auth/login", form);
      saveSession(res.data);
      onLogin(res.data);
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data || "Invalid credentials. Please try again.");
    } finally { setLoading(false); }
  };

  const inputStyle = (field) => ({
    ...S.input,
    borderColor: focusField === field ? "rgba(56,189,248,0.6)" : "rgba(56,189,248,0.12)",
    boxShadow: focusField === field ? "0 0 0 3px rgba(56,189,248,0.18)" : "none",
  });

  return (
    <div style={S.page}>
      <div style={S.blob1} />
      <div style={S.blob2} />
      <div style={S.blob3} />

      {/* Left panel */}
      <div style={S.left}>
        <div style={S.brandRow}>
          <div style={S.brandIcon}>🔍</div>
          <div>
            <div style={S.brandName}>SearchSphere</div>
            <div style={S.tagline}>Enterprise Commerce Platform</div>
          </div>
        </div>
        <div style={S.heroTitle}>
          Discover.<br />Manage.<br />Grow.
        </div>
        <div style={S.heroSub}>
          A powerful platform connecting admins and users through intelligent product discovery, seamless cart management, and real-time collaboration.
        </div>
        <div style={S.featureList}>
          {features.map((f, i) => (
            <div key={i} style={S.featureItem}>
              <div style={{ ...S.featureIcon, background: f.color }}>{f.icon}</div>
              <span style={S.featureText}>{f.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel — card */}
      <div style={S.right}>
        <div style={S.card}>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <div style={{
              width: 64, height: 64, borderRadius: 18,
              background: "linear-gradient(135deg, rgba(56,189,248,0.3), rgba(244,114,182,0.3))",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 30, margin: "0 auto 16px",
              border: "1px solid rgba(56,189,248,0.3)",
            }}>🔐</div>
            <div style={S.cardTitle}>Welcome Back</div>
            <div style={S.cardSub}>Sign in to your account to continue</div>
          </div>

          <div style={S.divider} />

          {error && (
            <div style={S.error}>
              <span>⚠️</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={S.fieldGroup}>
              <label style={S.label}>USERNAME</label>
              <div style={S.inputWrap}>
                <span style={S.inputIcon}>👤</span>
                <input
                  style={inputStyle("username")}
                  placeholder="Enter your username"
                  value={form.username}
                  onChange={e => setForm({ ...form, username: e.target.value })}
                  onFocus={() => setFocusField("username")}
                  onBlur={() => setFocusField("")}
                />
              </div>
            </div>

            <div style={S.fieldGroup}>
              <label style={S.label}>PASSWORD</label>
              <div style={S.inputWrap}>
                <span style={S.inputIcon}>🔒</span>
                <input
                  type="password"
                  style={inputStyle("password")}
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  onFocus={() => setFocusField("password")}
                  onBlur={() => setFocusField("")}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                ...S.btn,
                opacity: loading ? 0.7 : 1,
                transform: loading ? "scale(0.98)" : "scale(1)",
              }}
              onMouseEnter={e => { if (!loading) e.target.style.boxShadow = "0 8px 30px rgba(56,189,248,0.6)"; }}
              onMouseLeave={e => { e.target.style.boxShadow = "0 4px 20px rgba(56,189,248,0.4)"; }}
            >
              {loading ? "Signing in..." : "Sign In →"}
            </button>
          </form>

          <div style={S.link}>
            Don't have an account?{" "}
            <button style={S.linkBtn} onClick={goRegister}>Create one</button>
          </div>
        </div>
      </div>
    </div>
  );
}
