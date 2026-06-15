import { useState, useEffect } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import { loadSession, clearSession } from "./api/api";

export default function App() {
  const [page, setPage] = useState("login");
  const [auth, setAuth] = useState(null);
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    const session = loadSession();
    if (session?.token) {
      setAuth(session);
      setPage(session.role === "ADMIN" ? "admin" : "user");
    }
    setBooting(false);
  }, []);

  const handleLogin = (data) => {
    setAuth(data);
    setPage(data.role === "ADMIN" ? "admin" : "user");
  };

  const handleLogout = () => {
    clearSession();
    setAuth(null);
    setPage("login");
  };

  if (booting) return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      justifyContent: "center", background: "var(--bg-primary)"
    }}>
      <div style={{ textAlign: "center" }}>
        <div style={{
          width: 60, height: 60, borderRadius: "50%",
          border: "3px solid var(--border)", borderTop: "3px solid var(--accent)",
          animation: "spin 0.8s linear infinite", margin: "0 auto 16px"
        }} />
        <div style={{ color: "var(--text-secondary)", fontSize: 14 }}>Loading SearchSphere...</div>
      </div>
    </div>
  );

  if (page === "login")    return <Login onLogin={handleLogin} goRegister={() => setPage("register")} />;
  if (page === "register") return <Register onRegistered={() => setPage("login")} goLogin={() => setPage("login")} />;
  if (page === "admin")    return <AdminDashboard auth={auth} onLogout={handleLogout} />;
  if (page === "user")     return <UserDashboard auth={auth} onLogout={handleLogout} />;
}
