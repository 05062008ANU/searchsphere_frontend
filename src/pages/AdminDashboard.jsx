import { useState, useEffect, useCallback } from "react";
import { API } from "../api/api";

/* ─── tiny helpers ─────────────────────────────────── */
const css = {
  page: { minHeight: "100vh", background: "var(--bg-primary)", fontFamily: "'Inter',sans-serif" },

  /* sidebar */
  sidebar: {
    position: "fixed", left: 0, top: 0, bottom: 0, width: 240,
    background: "linear-gradient(180deg,#f0f9ff 0%,#fff5f9 100%)",
    borderRight: "1px solid rgba(56,189,248,0.14)",
    display: "flex", flexDirection: "column", zIndex: 100,
    padding: "24px 0",
  },
  logo: {
    display: "flex", alignItems: "center", gap: 10,
    padding: "0 24px 24px",
    borderBottom: "1px solid rgba(56,189,248,0.08)",
    marginBottom: 16,
  },
  logoIcon: {
    width: 38, height: 38, borderRadius: 10,
    background: "linear-gradient(135deg,#38bdf8,#f472b6)",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 18, boxShadow: "0 0 20px rgba(56,189,248,0.4)",
  },
  logoText: { fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, fontSize:17, color:"var(--text-primary)" },
  logoSub: { fontSize:10, color:"var(--text-muted)", letterSpacing:1, textTransform:"uppercase" },
  navItem: (active) => ({
    display:"flex", alignItems:"center", gap:12,
    padding:"11px 24px", cursor:"pointer", fontSize:14, fontWeight:500,
    color: active ? "#0369a1" : "var(--text-secondary)",
    background: active ? "rgba(56,189,248,0.14)" : "transparent",
    borderRight: active ? "3px solid #38bdf8" : "3px solid transparent",
    transition:"all 0.18s",
  }),
  navIcon: { fontSize:16, width:20, textAlign:"center" },
  sideBottom: { marginTop:"auto", padding:"16px 24px", borderTop:"1px solid rgba(56,189,248,0.08)" },
  userBadge: {
    display:"flex", alignItems:"center", gap:10, padding:"10px 12px",
    background:"rgba(56,189,248,0.06)", borderRadius:10,
    border:"1px solid rgba(244,114,182,0.1)", marginBottom:10,
  },
  avatar: {
    width:34, height:34, borderRadius:"50%",
    background:"linear-gradient(135deg,#f59e0b,#ef4444)",
    display:"flex", alignItems:"center", justifyContent:"center",
    fontSize:14, fontWeight:700, color:"#fff", flexShrink:0,
  },
  logoutBtn: {
    width:"100%", padding:"9px",
    background:"rgba(239,68,68,0.1)", border:"1px solid rgba(239,68,68,0.25)",
    borderRadius:8, color:"#dc2626", fontSize:13, fontWeight:600,
    cursor:"pointer", transition:"all 0.18s", display:"flex",
    alignItems:"center", justifyContent:"center", gap:6,
  },

  /* main */
  main: { marginLeft:240, padding:"28px 32px", minHeight:"100vh" },
  topBar: {
    display:"flex", alignItems:"center", justifyContent:"space-between",
    marginBottom:28,
  },
  pageTitle: {
    fontFamily:"'Space Grotesk',sans-serif", fontSize:22, fontWeight:700,
    color:"var(--text-primary)",
  },
  badge: (c) => ({
    padding:"4px 12px", borderRadius:20, fontSize:11, fontWeight:700,
    letterSpacing:0.5, background:`${c}22`, color:c, border:`1px solid ${c}44`,
  }),

  /* stat cards */
  statsGrid: { display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:28 },
  statCard: (color) => ({
    background:"var(--bg-card)", borderRadius:16,
    border:`1px solid ${color}22`,
    padding:"20px 22px",
    boxShadow:`0 4px 20px rgba(0,0,0,0.3)`,
    position:"relative", overflow:"hidden",
  }),
  statGlow: (color) => ({
    position:"absolute", top:-30, right:-30,
    width:100, height:100, borderRadius:"50%",
    background:`radial-gradient(circle,${color}33 0%,transparent 70%)`,
    pointerEvents:"none",
  }),
  statNum: { fontSize:28, fontWeight:800, color:"var(--text-primary)", lineHeight:1 },
  statLabel: { fontSize:12, color:"var(--text-muted)", marginTop:4, letterSpacing:0.5, textTransform:"uppercase" },
  statIcon: (color) => ({
    width:40, height:40, borderRadius:10,
    background:`${color}22`, border:`1px solid ${color}33`,
    display:"flex", alignItems:"center", justifyContent:"center",
    fontSize:18, marginBottom:12,
  }),

  /* table */
  tableCard: {
    background:"var(--bg-card)", borderRadius:16,
    border:"1px solid var(--border)", overflow:"hidden",
    boxShadow:"0 4px 20px rgba(0,0,0,0.2)",
  },
  tableHeader: {
    display:"flex", alignItems:"center", justifyContent:"space-between",
    padding:"18px 22px",
    borderBottom:"1px solid var(--border)",
  },
  tableTitle: { fontSize:15, fontWeight:700, color:"var(--text-primary)" },
  table: { width:"100%", borderCollapse:"collapse" },
  th: {
    textAlign:"left", padding:"11px 20px",
    fontSize:11, fontWeight:600, color:"var(--text-muted)",
    letterSpacing:0.8, textTransform:"uppercase",
    background:"rgba(56,189,248,0.04)", borderBottom:"1px solid var(--border)",
  },
  td: {
    padding:"13px 20px", fontSize:13, color:"var(--text-secondary)",
    borderBottom:"1px solid rgba(56,189,248,0.05)",
  },
  tdPrimary: { fontSize:14, fontWeight:600, color:"var(--text-primary)" },

  /* action buttons */
  editBtn: {
    padding:"5px 12px", borderRadius:6, fontSize:12, fontWeight:600,
    background:"rgba(56,189,248,0.18)", border:"1px solid rgba(56,189,248,0.3)",
    color:"#0369a1", cursor:"pointer", marginRight:6, transition:"all 0.15s",
  },
  delBtn: {
    padding:"5px 12px", borderRadius:6, fontSize:12, fontWeight:600,
    background:"rgba(239,68,68,0.12)", border:"1px solid rgba(239,68,68,0.25)",
    color:"#dc2626", cursor:"pointer", transition:"all 0.15s",
  },
  addBtn: {
    padding:"9px 18px", borderRadius:10, fontSize:13, fontWeight:700,
    background:"linear-gradient(135deg,#38bdf8,#f472b6)",
    border:"none", color:"#fff", cursor:"pointer",
    boxShadow:"0 4px 16px rgba(56,189,248,0.35)", display:"flex",
    alignItems:"center", gap:6, transition:"all 0.18s",
  },

  /* modal */
  overlay: {
    position:"fixed", inset:0, background:"rgba(0,0,0,0.7)",
    backdropFilter:"blur(4px)", display:"flex",
    alignItems:"center", justifyContent:"center", zIndex:999,
  },
  modal: {
    background:"#ffffff", borderRadius:20, padding:"36px 40px",
    width:"100%", maxWidth:480,
    border:"1px solid rgba(56,189,248,0.2)",
    boxShadow:"0 40px 80px rgba(0,0,0,0.6)",
    animation:"fadeIn 0.25s ease",
  },
  modalTitle: {
    fontFamily:"'Space Grotesk',sans-serif", fontSize:20, fontWeight:700,
    color:"var(--text-primary)", marginBottom:4,
  },
  modalSub: { fontSize:13, color:"var(--text-secondary)", marginBottom:24 },
  mLabel: { display:"block", fontSize:12, fontWeight:600, color:"var(--text-secondary)", marginBottom:6, letterSpacing:0.5 },
  mInput: {
    width:"100%", padding:"10px 14px",
    background:"rgba(56,189,248,0.08)", border:"1px solid rgba(56,189,248,0.12)",
    borderRadius:8, color:"var(--text-primary)", fontSize:14, outline:"none",
    transition:"border 0.2s", marginBottom:14,
  },
  mSelect: {
    width:"100%", padding:"10px 14px",
    background:"#f8fbff", border:"1px solid rgba(56,189,248,0.12)",
    borderRadius:8, color:"var(--text-primary)", fontSize:14, outline:"none",
    marginBottom:14,
  },
  mBtnRow: { display:"flex", gap:10, marginTop:8 },
  mSaveBtn: {
    flex:1, padding:"11px",
    background:"linear-gradient(135deg,#38bdf8,#f472b6)",
    border:"none", borderRadius:10, color:"#fff",
    fontSize:14, fontWeight:700, cursor:"pointer",
  },
  mCancelBtn: {
    flex:1, padding:"11px",
    background:"rgba(56,189,248,0.08)", border:"1px solid rgba(56,189,248,0.12)",
    borderRadius:10, color:"var(--text-secondary)",
    fontSize:14, fontWeight:600, cursor:"pointer",
  },
  toast: (type) => ({
    position:"fixed", bottom:28, right:28, zIndex:9999,
    padding:"14px 20px", borderRadius:12, fontSize:14, fontWeight:600,
    background: type==="success" ? "rgba(16,185,129,0.15)" : "rgba(239,68,68,0.15)",
    border: `1px solid ${type==="success" ? "rgba(16,185,129,0.4)" : "rgba(239,68,68,0.4)"}`,
    color: type==="success" ? "#059669" : "#ef4444",
    boxShadow:"0 8px 30px rgba(0,0,0,0.4)",
    display:"flex", alignItems:"center", gap:8,
    animation:"slideDown 0.3s ease",
  }),
  empty: { padding:"48px", textAlign:"center", color:"var(--text-muted)", fontSize:14 },
  rolePill: (r) => ({
    padding:"3px 10px", borderRadius:20, fontSize:11, fontWeight:700,
    background: r==="ADMIN" ? "rgba(245,158,11,0.15)" : "rgba(14,165,233,0.18)",
    color: r==="ADMIN" ? "#fbbf24" : "#22d3ee",
    border: `1px solid ${r==="ADMIN" ? "rgba(245,158,11,0.3)" : "rgba(14,165,233,0.3)"}`,
  }),
  searchInput: {
    padding:"8px 14px 8px 36px",
    background:"rgba(56,189,248,0.08)", border:"1px solid rgba(56,189,248,0.1)",
    borderRadius:8, color:"var(--text-primary)", fontSize:13, outline:"none", width:200,
  },
  searchWrap: { position:"relative" },
  searchIcon: {
    position:"absolute", left:11, top:"50%", transform:"translateY(-50%)",
    fontSize:13, opacity:0.4, pointerEvents:"none",
  },
};

/* ─── Modal ─────────────────────────────────────────── */
function Modal({ title, sub, children, onClose }) {
  return (
    <div style={css.overlay} onClick={e => e.target===e.currentTarget&&onClose()}>
      <div style={css.modal}>
        <div style={css.modalTitle}>{title}</div>
        <div style={css.modalSub}>{sub}</div>
        {children}
      </div>
    </div>
  );
}

/* ─── Toast ─────────────────────────────────────────── */
function Toast({ msg, type, onDone }) {
  useEffect(() => { const t=setTimeout(onDone,2800); return ()=>clearTimeout(t); }, [onDone]);
  return <div style={css.toast(type)}>{type==="success"?"✅":"❌"} {msg}</div>;
}

export default function AdminDashboard({ auth, onLogout }) {
  const [tab, setTab] = useState("users");
  const [users, setUsers] = useState([]);
  const [items, setItems] = useState([]);
  const [cats, setCats]   = useState([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  /* modals */
  const [editUser, setEditUser] = useState(null);
  const [addProduct, setAddProduct] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [addCat, setAddCat] = useState(false);
  const [editCat, setEditCat] = useState(null);

  /* search */
  const [userSearch, setUserSearch] = useState("");
  const [productSearch, setProductSearch] = useState("");

  const showToast = (msg, type="success") => setToast({ msg, type });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [uRes, iRes, cRes] = await Promise.all([
        API.get("/auth/users"),
        API.get("/items"),
        API.get("/items/categories"),
      ]);
      setUsers(uRes.data);
      setItems(iRes.data);
      setCats(cRes.data);
    } catch { showToast("Failed to load data","error"); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  /* ── User actions ── */
  const deleteUser = async (id) => {
    if (!confirm("Delete this user?")) return;
    try { await API.delete(`/auth/users/${id}`); setUsers(u=>u.filter(x=>x.id!==id)); showToast("User deleted"); }
    catch { showToast("Delete failed","error"); }
  };

  const saveUser = async (u) => {
    try {
      const res = await API.put(`/auth/users/${u.id}`, u);
      setUsers(prev=>prev.map(x=>x.id===u.id?res.data:x));
      setEditUser(null); showToast("User updated");
    } catch { showToast("Update failed","error"); }
  };

  /* ── Product actions ── */
  const saveProduct = async (p) => {
    try {
      const res = await API.post("/items/add", p);
      setItems(prev=>[...prev, res.data]); setAddProduct(false); showToast("Product added");
    } catch { showToast("Failed to add product","error"); }
  };

  const updateProduct = async (p) => {
    try {
      const res = await API.put(`/items/${p.id}`, p);
      setItems(prev=>prev.map(x=>x.id===p.id?res.data:x));
      setEditProduct(null); showToast("Product updated");
    } catch { showToast("Update failed","error"); }
  };

  const deleteProduct = async (id) => {
    if (!confirm("Delete this product?")) return;
    try { await API.delete(`/items/${id}`); setItems(i=>i.filter(x=>x.id!==id)); showToast("Product deleted"); }
    catch { showToast("Delete failed","error"); }
  };

  const saveCat = async (name) => {
    try {
      const res = await API.post("/items/categories", { name });
      setCats(c=>[...c,res.data]); setAddCat(false); showToast("Category added");
    } catch { showToast("Failed","error"); }
  };

  const updateCat = async (id, name) => {
    try {
      const res = await API.put(`/items/categories/${id}`, { name });
      setCats(c=>c.map(x=>x.id===id?res.data:x));
      setEditCat(null); showToast("Category updated");
    } catch { showToast("Update failed","error"); }
  };

  const deleteCat = async (id) => {
    if (!confirm("Delete this category?")) return;
    try { await API.delete(`/items/categories/${id}`); setCats(c=>c.filter(x=>x.id!==id)); showToast("Category deleted"); }
    catch { showToast("Delete failed","error"); }
  };

  const nav = [
    { id:"users",    icon:"👥", label:"Users" },
    { id:"products", icon:"📦", label:"Products" },
    { id:"cats",     icon:"🏷️",  label:"Categories" },
  ];

  const filtUsers   = users.filter(u=>u.username?.toLowerCase().includes(userSearch.toLowerCase())||u.email?.toLowerCase().includes(userSearch.toLowerCase()));
  const filtProducts= items.filter(i=>i.title?.toLowerCase().includes(productSearch.toLowerCase()));

  return (
    <div style={css.page}>
      {/* ── Sidebar ── */}
      <div style={css.sidebar}>
        <div style={css.logo}>
          <div style={css.logoIcon}>🔍</div>
          <div>
            <div style={css.logoText}>SearchSphere</div>
            <div style={css.logoSub}>Admin Panel</div>
          </div>
        </div>
        {nav.map(n=>(
          <div key={n.id} style={css.navItem(tab===n.id)} onClick={()=>setTab(n.id)}>
            <span style={css.navIcon}>{n.icon}</span> {n.label}
            {n.id==="users" && <span style={{marginLeft:"auto",background:"rgba(56,189,248,0.2)",color:"#0369a1",borderRadius:10,padding:"1px 7px",fontSize:11}}>{users.length}</span>}
            {n.id==="products" && <span style={{marginLeft:"auto",background:"rgba(16,185,129,0.2)",color:"#059669",borderRadius:10,padding:"1px 7px",fontSize:11}}>{items.length}</span>}
          </div>
        ))}
        <div style={css.sideBottom}>
          <div style={css.userBadge}>
            <div style={css.avatar}>{auth?.username?.[0]?.toUpperCase()||"A"}</div>
            <div>
              <div style={{fontSize:13,fontWeight:600,color:"var(--text-primary)"}}>{auth?.username}</div>
              <div style={{fontSize:11,color:"var(--text-muted)"}}>Administrator</div>
            </div>
          </div>
          <button style={css.logoutBtn} onClick={onLogout}
            onMouseEnter={e=>e.target.style.background="rgba(239,68,68,0.2)"}
            onMouseLeave={e=>e.target.style.background="rgba(239,68,68,0.1)"}
          >🚪 Logout</button>
        </div>
      </div>

      {/* ── Main ── */}
      <div style={css.main}>
        {/* Stat cards */}
        <div style={css.statsGrid}>
          {[
            {label:"Total Users",val:users.length,icon:"👥",color:"#38bdf8"},
            {label:"Products",val:items.length,icon:"📦",color:"#10b981"},
            {label:"Categories",val:cats.length,icon:"🏷️",color:"#f59e0b"},
            {label:"Admins",val:users.filter(u=>u.role==="ADMIN").length,icon:"👑",color:"#ef4444"},
          ].map((s,i)=>(
            <div key={i} style={css.statCard(s.color)}>
              <div style={css.statGlow(s.color)}/>
              <div style={css.statIcon(s.color)}>{s.icon}</div>
              <div style={css.statNum}>{s.val}</div>
              <div style={css.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* ── Users tab ── */}
        {tab==="users" && (
          <div style={css.tableCard} className="fade-in">
            <div style={css.tableHeader}>
              <div style={css.tableTitle}>👥 All Registered Users</div>
              <div style={css.searchWrap}>
                <span style={css.searchIcon}>🔍</span>
                <input style={css.searchInput} placeholder="Search users…" value={userSearch} onChange={e=>setUserSearch(e.target.value)}/>
              </div>
            </div>
            {loading ? <div style={css.empty}>Loading...</div> : (
              <table style={css.table}>
                <thead>
                  <tr>
                    {["ID","Username","Email","Role","Actions"].map(h=><th key={h} style={css.th}>{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {filtUsers.length===0 ? (
                    <tr><td colSpan={5} style={{...css.td, textAlign:"center",padding:48}}>No users found</td></tr>
                  ) : filtUsers.map(u=>(
                    <tr key={u.id} style={{transition:"background 0.15s"}}
                      onMouseEnter={e=>e.currentTarget.style.background="rgba(56,189,248,0.04)"}
                      onMouseLeave={e=>e.currentTarget.style.background="transparent"}
                    >
                      <td style={{...css.td,color:"var(--text-muted)",fontSize:12}}>#{u.id}</td>
                      <td style={{...css.td,...css.tdPrimary}}>{u.username}</td>
                      <td style={css.td}>{u.email||"—"}</td>
                      <td style={css.td}><span style={css.rolePill(u.role)}>{u.role}</span></td>
                      <td style={css.td}>
                        <button style={css.editBtn} onClick={()=>setEditUser({...u})}>✏️ Edit</button>
                        <button style={css.delBtn} onClick={()=>deleteUser(u.id)}>🗑️ Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* ── Products tab ── */}
        {tab==="products" && (
          <div style={css.tableCard} className="fade-in">
            <div style={css.tableHeader}>
              <div style={css.tableTitle}>📦 All Products</div>
              <div style={{display:"flex",gap:10,alignItems:"center"}}>
                <div style={css.searchWrap}>
                  <span style={css.searchIcon}>🔍</span>
                  <input style={css.searchInput} placeholder="Search products…" value={productSearch} onChange={e=>setProductSearch(e.target.value)}/>
                </div>
                <button style={css.addBtn} onClick={()=>setAddProduct(true)}>＋ Add Product</button>
              </div>
            </div>
            {loading ? <div style={css.empty}>Loading...</div> : (
              <table style={css.table}>
                <thead>
                  <tr>{["ID","Title","Brand","Price","Category","Actions"].map(h=><th key={h} style={css.th}>{h}</th>)}</tr>
                </thead>
                <tbody>
                  {filtProducts.length===0 ? (
                    <tr><td colSpan={6} style={{...css.td,textAlign:"center",padding:48}}>No products found</td></tr>
                  ) : filtProducts.map(p=>(
                    <tr key={p.id}
                      onMouseEnter={e=>e.currentTarget.style.background="rgba(56,189,248,0.04)"}
                      onMouseLeave={e=>e.currentTarget.style.background="transparent"}
                    >
                      <td style={{...css.td,color:"var(--text-muted)",fontSize:12}}>#{p.id}</td>
                      <td style={{...css.td,...css.tdPrimary}}>
                        <div style={{display:"flex",alignItems:"center",gap:10}}>
                          {p.imageUrl && <img src={p.imageUrl} alt="" style={{width:32,height:32,borderRadius:6,objectFit:"cover"}} onError={e=>e.target.style.display="none"}/>}
                          {p.title}
                        </div>
                      </td>
                      <td style={css.td}>{p.brand||"—"}</td>
                      <td style={{...css.td,color:"#059669",fontWeight:600}}>₹{p.price?.toFixed(2)}</td>
                      <td style={css.td}>{p.category?.name||"—"}</td>
                      <td style={css.td}>
                        <button style={css.editBtn} onClick={()=>setEditProduct({...p,categoryId:p.category?.id})}>✏️ Edit</button>
                        <button style={css.delBtn} onClick={()=>deleteProduct(p.id)}>🗑️ Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* ── Categories tab ── */}
        {tab==="cats" && (
          <div style={css.tableCard} className="fade-in">
            <div style={css.tableHeader}>
              <div style={css.tableTitle}>🏷️ Categories</div>
              <button style={css.addBtn} onClick={()=>setAddCat(true)}>＋ Add Category</button>
            </div>
            <table style={css.table}>
              <thead><tr>{["ID","Name","Actions"].map(h=><th key={h} style={css.th}>{h}</th>)}</tr></thead>
              <tbody>
                {cats.length===0 ? (
                  <tr><td colSpan={3} style={{...css.td,textAlign:"center",padding:48}}>No categories yet</td></tr>
                ) : cats.map(c=>(
                  <tr key={c.id}
                    onMouseEnter={e=>e.currentTarget.style.background="rgba(56,189,248,0.04)"}
                    onMouseLeave={e=>e.currentTarget.style.background="transparent"}
                  >
                    <td style={{...css.td,color:"var(--text-muted)",fontSize:12}}>#{c.id}</td>
                    <td style={{...css.td,...css.tdPrimary}}>{c.name}</td>
                    <td style={css.td}>
                      <button style={css.editBtn} onClick={()=>setEditCat({...c})}>✏️ Edit</button>
                      <button style={css.delBtn} onClick={()=>deleteCat(c.id)}>🗑️ Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── Edit User Modal ── */}
      {editUser && (
        <Modal title="Edit User" sub="Update user details below" onClose={()=>setEditUser(null)}>
          <EditUserForm user={editUser} onSave={saveUser} onCancel={()=>setEditUser(null)} />
        </Modal>
      )}

      {/* ── Add Product Modal ── */}
      {addProduct && (
        <Modal title="Add Product" sub="Fill in the product details" onClose={()=>setAddProduct(false)}>
          <ProductForm cats={cats} onSave={saveProduct} onCancel={()=>setAddProduct(false)} />
        </Modal>
      )}

      {/* ── Edit Product Modal ── */}
      {editProduct && (
        <Modal title="Edit Product" sub="Update product details" onClose={()=>setEditProduct(null)}>
          <ProductForm cats={cats} initial={editProduct} onSave={updateProduct} onCancel={()=>setEditProduct(null)} />
        </Modal>
      )}

      {/* ── Add Category Modal ── */}
      {addCat && (
        <Modal title="Add Category" sub="Enter a category name" onClose={()=>setAddCat(false)}>
          <AddCatForm onSave={saveCat} onCancel={()=>setAddCat(false)} />
        </Modal>
      )}

      {/* ── Edit Category Modal ── */}
      {editCat && (
        <Modal title="Edit Category" sub="Update category name" onClose={()=>setEditCat(null)}>
          <AddCatForm initial={editCat.name} onSave={(name)=>updateCat(editCat.id,name)} onCancel={()=>setEditCat(null)} saveLabel="Update Category" />
        </Modal>
      )}

      {toast && <Toast msg={toast.msg} type={toast.type} onDone={()=>setToast(null)} />}
    </div>
  );
}

/* ── Sub-forms ─────────────────────────────────────── */
function EditUserForm({ user, onSave, onCancel }) {
  const [f, setF] = useState({ ...user, password: "" });
  return (
    <>
      <label style={css.mLabel}>Username</label>
      <input style={css.mInput} value={f.username} onChange={e=>setF({...f,username:e.target.value})} />
      <label style={css.mLabel}>Email</label>
      <input style={css.mInput} value={f.email||""} onChange={e=>setF({...f,email:e.target.value})} />
      <label style={css.mLabel}>Role</label>
      <select style={css.mSelect} value={f.role} onChange={e=>setF({...f,role:e.target.value})}>
        <option value="USER">USER</option>
        <option value="ADMIN">ADMIN</option>
      </select>
      <label style={css.mLabel}>New Password (leave blank to keep)</label>
      <input type="password" style={css.mInput} placeholder="New password" value={f.password} onChange={e=>setF({...f,password:e.target.value})} />
      <div style={css.mBtnRow}>
        <button style={css.mSaveBtn} onClick={()=>onSave(f)}>Save Changes</button>
        <button style={css.mCancelBtn} onClick={onCancel}>Cancel</button>
      </div>
    </>
  );
}

function ProductForm({ cats, initial, onSave, onCancel }) {
  const [f, setF] = useState(initial || { title:"", description:"", price:"", brand:"", imageUrl:"", categoryId:"" });
  return (
    <>
      <label style={css.mLabel}>Title</label>
      <input style={css.mInput} placeholder="Product title" value={f.title} onChange={e=>setF({...f,title:e.target.value})} />
      <label style={css.mLabel}>Description</label>
      <input style={css.mInput} placeholder="Description" value={f.description||""} onChange={e=>setF({...f,description:e.target.value})} />
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
        <div>
          <label style={css.mLabel}>Price (₹)</label>
          <input style={css.mInput} type="number" placeholder="0.00" value={f.price} onChange={e=>setF({...f,price:e.target.value})} />
        </div>
        <div>
          <label style={css.mLabel}>Brand</label>
          <input style={css.mInput} placeholder="Brand name" value={f.brand||""} onChange={e=>setF({...f,brand:e.target.value})} />
        </div>
      </div>
      <label style={css.mLabel}>Image URL</label>
      <input style={css.mInput} placeholder="https://..." value={f.imageUrl||""} onChange={e=>setF({...f,imageUrl:e.target.value})} />
      <label style={css.mLabel}>Category</label>
      <select style={css.mSelect} value={f.categoryId||""} onChange={e=>setF({...f,categoryId:e.target.value})}>
        <option value="">No category</option>
        {cats.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
      </select>
      <div style={css.mBtnRow}>
        <button style={css.mSaveBtn} onClick={()=>onSave(f)}>{initial?"Update Product":"Add Product"}</button>
        <button style={css.mCancelBtn} onClick={onCancel}>Cancel</button>
      </div>
    </>
  );
}

function AddCatForm({ onSave, onCancel, initial="", saveLabel="Add Category" }) {
  const [name, setName] = useState(initial);
  return (
    <>
      <label style={css.mLabel}>Category Name</label>
      <input style={css.mInput} placeholder="e.g. Electronics" value={name} onChange={e=>setName(e.target.value)} />
      <div style={css.mBtnRow}>
        <button style={css.mSaveBtn} onClick={()=>name&&onSave(name)}>{saveLabel}</button>
        <button style={css.mCancelBtn} onClick={onCancel}>Cancel</button>
      </div>
    </>
  );
}
