import axios from "axios";

export const API = axios.create({
  baseURL: "http://localhost:8000",
  headers: { "Content-Type": "application/json" }
});

const SESSION_KEY = "searchsphere_session";

API.interceptors.request.use((config) => {
  const session = getSession();
  if (session?.token) {
    config.headers["Authorization"] = `Bearer ${session.token}`;
  }
  return config;
});

API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) clearSession();
    return Promise.reject(err);
  }
);

export const saveSession = (data) => {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify({
      token: data.token,
      role: data.role,
      userId: data.userId,
      username: data.username,
      email: data.email,
      loginTime: Date.now()
    }));
  } catch {}
};

export const getSession = () => {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw);
    if (Date.now() - session.loginTime > 86400000) { clearSession(); return null; }
    return session;
  } catch { return null; }
};

export const loadSession = getSession;

export const clearSession = () => {
  try { localStorage.removeItem(SESSION_KEY); } catch {}
};
