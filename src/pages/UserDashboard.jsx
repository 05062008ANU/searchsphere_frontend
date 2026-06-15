import { useState, useEffect, useCallback } from "react";
import { API } from "../api/api";

const css = {
  page: { minHeight:"100vh", background:"var(--bg-primary)", fontFamily:"'Inter',sans-serif" },

  /* top nav */
  nav: {
    position:"sticky", top:0, zIndex:100,
    background:"rgba(255,255,255,0.85)", backdropFilter:"blur(12px)",
    borderBottom:"1px solid rgba(56,189,248,0.14)",
    display:"flex", alignItems:"center", justifyContent:"space-between",
    padding:"0 32px", height:64,
  },
  navLeft: { display:"flex", alignItems:"center", gap:12 },
  navLogo: {
    display:"flex", alignItems:"center", gap:10,
  },
  logoBox: {
    width:36, height:36, borderRadius:10,
    background:"linear-gradient(135deg,#38bdf8,#f472b6)",
    display:"flex", alignItems:"center", justifyContent:"center",
    fontSize:18,
  },
  logoName: {
    fontFamily:"'Space Grotesk',sans-serif", fontWeight:700,
    fontSize:18, color:"var(--text-primary)",
  },
  navRight: { display:"flex", alignItems:"center", gap:12 },
  userChip: {
    display:"flex", alignItems:"center", gap:8,
    padding:"6px 14px 6px 8px",
    background:"rgba(56,189,248,0.08)", borderRadius:20,
    border:"1px solid rgba(56,189,248,0.1)", fontSize:13, color:"var(--text-secondary)",
  },
  avatar: {
    width:28, height:28, borderRadius:"50%",
    background:"linear-gradient(135deg,#38bdf8,#0ea5e9)",
    display:"flex", alignItems:"center", justifyContent:"center",
    fontSize:12, fontWeight:700, color:"#fff",
  },
  cartBtn: (count) => ({
    position:"relative", padding:"8px 16px",
    background: count>0 ? "linear-gradient(135deg,#38bdf8,#f472b6)" : "rgba(56,189,248,0.14)",
    border: count>0 ? "none" : "1px solid rgba(56,189,248,0.3)",
    borderRadius:10, color: count>0 ? "#fff" : "#0369a1",
    fontSize:13, fontWeight:600, cursor:"pointer",
    transition:"all 0.2s", display:"flex", alignItems:"center", gap:6,
    boxShadow: count>0 ? "0 4px 16px rgba(56,189,248,0.4)" : "none",
  }),
  cartBadge: {
    position:"absolute", top:-5, right:-5,
    width:18, height:18, borderRadius:"50%",
    background:"#ef4444", color:"#fff",
    fontSize:10, fontWeight:700,
    display:"flex", alignItems:"center", justifyContent:"center",
    border:"2px solid var(--bg-primary)",
  },
  logoutBtn: {
    padding:"8px 14px",
    background:"rgba(239,68,68,0.1)", border:"1px solid rgba(239,68,68,0.25)",
    borderRadius:10, color:"#dc2626", fontSize:13, fontWeight:600,
    cursor:"pointer", transition:"all 0.18s",
  },

  /* body */
  body: { padding:"28px 32px" },

  /* hero */
  hero: {
    borderRadius:20, padding:"36px 40px", marginBottom:28,
    background:"linear-gradient(135deg,rgba(56,189,248,0.18) 0%,rgba(244,114,182,0.12) 50%,rgba(14,165,233,0.1) 100%)",
    border:"1px solid rgba(56,189,248,0.2)",
    position:"relative", overflow:"hidden",
  },
  heroGlow: {
    position:"absolute", top:-60, right:-60,
    width:250, height:250, borderRadius:"50%",
    background:"radial-gradient(circle,rgba(56,189,248,0.25) 0%,transparent 70%)",
    pointerEvents:"none",
  },
  heroTitle: {
    fontFamily:"'Space Grotesk',sans-serif", fontSize:24, fontWeight:700,
    color:"var(--text-primary)", marginBottom:6,
  },
  heroSub: { fontSize:14, color:"var(--text-secondary)" },

  /* filter bar */
  filterBar: {
    display:"flex", gap:12, alignItems:"center", marginBottom:24, flexWrap:"wrap",
  },
  searchBox: {
    display:"flex", alignItems:"center", gap:0, flex:1, minWidth:220,
    background:"rgba(56,189,248,0.08)",
    border:"1px solid rgba(56,189,248,0.12)",
    borderRadius:10, overflow:"hidden",
  },
  searchIconBox: {
    padding:"0 12px", fontSize:15, opacity:0.4,
    background:"transparent", borderRight:"1px solid rgba(56,189,248,0.08)",
    height:42, display:"flex", alignItems:"center",
  },
  searchInput: {
    flex:1, padding:"10px 14px",
    background:"transparent", border:"none",
    color:"var(--text-primary)", fontSize:14, outline:"none",
  },
  filterInput: {
    padding:"10px 14px",
    background:"rgba(56,189,248,0.08)", border:"1px solid rgba(56,189,248,0.12)",
    borderRadius:10, color:"var(--text-primary)", fontSize:13, outline:"none",
    width:130,
  },
  filterSelect: {
    padding:"10px 14px",
    background:"#f0f9ff", border:"1px solid rgba(56,189,248,0.12)",
    borderRadius:10, color:"var(--text-primary)", fontSize:13, outline:"none",
    minWidth:150,
  },
  clearBtn: {
    padding:"9px 16px",
    background:"rgba(239,68,68,0.1)", border:"1px solid rgba(239,68,68,0.2)",
    borderRadius:10, color:"#dc2626", fontSize:12, fontWeight:600,
    cursor:"pointer",
  },
  searchBtn: {
    padding:"10px 20px",
    background:"linear-gradient(135deg,#38bdf8,#f472b6)",
    border:"none", borderRadius:10, color:"#fff",
    fontSize:13, fontWeight:700, cursor:"pointer",
    boxShadow:"0 4px 14px rgba(56,189,248,0.35)",
  },

  /* product grid */
  grid: {
    display:"grid",
    gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",
    gap:20, marginBottom:32,
  },
  card: {
    background:"var(--bg-card)", borderRadius:16,
    border:"1px solid var(--border)",
    overflow:"hidden", transition:"all 0.22s",
    cursor:"pointer",
  },
  cardImg: { width:"100%", height:180, objectFit:"cover" },
  cardImgPlaceholder: {
    width:"100%", height:180,
    background:"linear-gradient(135deg,rgba(56,189,248,0.12),rgba(244,114,182,0.08))",
    display:"flex", alignItems:"center", justifyContent:"center",
    fontSize:48, color:"rgba(56,189,248,0.12)",
  },
  cardBody: { padding:"16px" },
  cardTitle: { fontSize:14, fontWeight:700, color:"var(--text-primary)", marginBottom:4, lineHeight:1.3 },
  cardBrand: { fontSize:11, color:"var(--text-muted)", textTransform:"uppercase", letterSpacing:0.6, marginBottom:8 },
  cardCat: {
    display:"inline-block", padding:"2px 8px", borderRadius:20,
    background:"rgba(56,189,248,0.18)", color:"#0369a1",
    fontSize:10, fontWeight:600, letterSpacing:0.3, marginBottom:10,
  },
  cardPrice: { fontSize:18, fontWeight:800, color:"#059669", marginBottom:12 },
  addCartBtn: {
    width:"100%", padding:"9px",
    background:"linear-gradient(135deg,#38bdf8,#f472b6)",
    border:"none", borderRadius:8,
    color:"#fff", fontSize:13, fontWeight:700, cursor:"pointer",
    transition:"all 0.18s",
    boxShadow:"0 3px 12px rgba(56,189,248,0.3)",
  },

  /* cart panel */
  cartOverlay: {
    position:"fixed", inset:0,
    background:"rgba(0,0,0,0.5)", backdropFilter:"blur(4px)",
    zIndex:500,
  },
  cartPanel: {
    position:"fixed", right:0, top:0, bottom:0,
    width:400, background:"#ffffff",
    borderLeft:"1px solid rgba(56,189,248,0.2)",
    zIndex:501, display:"flex", flexDirection:"column",
    boxShadow:"-20px 0 60px rgba(0,0,0,0.5)",
    animation:"slideDown 0.25s ease",
  },
  cartHeader: {
    padding:"24px 24px 20px",
    borderBottom:"1px solid rgba(244,114,182,0.1)",
    display:"flex", alignItems:"center", justifyContent:"space-between",
  },
  cartTitle: { fontFamily:"'Space Grotesk',sans-serif", fontSize:18, fontWeight:700, color:"var(--text-primary)" },
  cartClose: {
    width:32, height:32, borderRadius:8,
    background:"rgba(244,114,182,0.1)", border:"1px solid rgba(56,189,248,0.1)",
    color:"var(--text-secondary)", fontSize:16, cursor:"pointer",
    display:"flex", alignItems:"center", justifyContent:"center",
  },
  cartList: { flex:1, overflowY:"auto", padding:"16px 24px" },
  cartItem: {
    display:"flex", gap:12, alignItems:"center",
    padding:"14px 0", borderBottom:"1px solid rgba(56,189,248,0.06)",
  },
  cartItemImg: {
    width:52, height:52, borderRadius:8, objectFit:"cover", flexShrink:0,
  },
  cartItemPlaceholder: {
    width:52, height:52, borderRadius:8,
    background:"rgba(56,189,248,0.12)", flexShrink:0,
    display:"flex", alignItems:"center", justifyContent:"center", fontSize:20,
  },
  cartItemInfo: { flex:1, minWidth:0 },
  cartItemTitle: { fontSize:13, fontWeight:600, color:"var(--text-primary)", marginBottom:2, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" },
  cartItemPrice: { fontSize:12, color:"#059669", fontWeight:700 },
  qtyRow: { display:"flex", alignItems:"center", gap:8, marginTop:6 },
  qtyBtn: {
    width:22, height:22, borderRadius:4, border:"1px solid rgba(56,189,248,0.16)",
    background:"rgba(56,189,248,0.08)", color:"var(--text-primary)",
    fontSize:14, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center",
  },
  qtyNum: { fontSize:13, fontWeight:700, color:"var(--text-primary)", minWidth:20, textAlign:"center" },
  removeBtn: {
    background:"rgba(239,68,68,0.1)", border:"1px solid rgba(239,68,68,0.2)",
    borderRadius:6, padding:"4px 8px", color:"#dc2626",
    fontSize:11, cursor:"pointer",
  },
  cartFooter: { padding:"20px 24px", borderTop:"1px solid rgba(244,114,182,0.1)" },
  cartTotal: {
    display:"flex", justifyContent:"space-between", alignItems:"center",
    marginBottom:16, padding:"14px 16px",
    background:"rgba(56,189,248,0.1)", borderRadius:10,
    border:"1px solid rgba(56,189,248,0.18)",
  },
  cartTotalLabel: { fontSize:14, fontWeight:600, color:"var(--text-secondary)" },
  cartTotalVal: { fontSize:22, fontWeight:800, color:"#059669" },
  checkoutBtn: {
    width:"100%", padding:"13px",
    background:"linear-gradient(135deg,#10b981,#059669)",
    border:"none", borderRadius:10, color:"#fff",
    fontSize:14, fontWeight:700, cursor:"pointer",
    boxShadow:"0 4px 16px rgba(16,185,129,0.35)",
  },
  emptyCart: { padding:"48px", textAlign:"center" },

  /* toast */
  toast: {
    position:"fixed", bottom:28, right:28, zIndex:9999,
    padding:"14px 20px", borderRadius:12, fontSize:14, fontWeight:600,
    background:"rgba(16,185,129,0.15)",
    border:"1px solid rgba(16,185,129,0.4)",
    color:"#059669",
    boxShadow:"0 8px 30px rgba(0,0,0,0.4)",
    display:"flex", alignItems:"center", gap:10,
    maxWidth:340,
    animation:"slideDown 0.3s ease",
  },
  emptyState: { padding:"60px 32px", textAlign:"center" },
  emptyIcon: { fontSize:48, marginBottom:12, opacity:0.5 },
  emptyMsg: { fontSize:15, color:"var(--text-muted)" },
};

/* ── Toast ── */
function Toast({ msg, onDone }) {
  useEffect(() => { const t=setTimeout(onDone,2800); return ()=>clearTimeout(t); },[onDone]);
  return <div style={css.toast}>🛒 {msg}</div>;
}

export default function UserDashboard({ auth, onLogout }) {
  const [items, setItems]   = useState([]);
  const [cats, setCats]     = useState([]);
  const [cart, setCart]     = useState([]);
  const [loading, setLoading] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast]   = useState(null);

  /* filters */
  const [q, setQ]           = useState("");
  const [minP, setMinP]     = useState("");
  const [maxP, setMaxP]     = useState("");
  const [brand, setBrand]   = useState("");
  const [catId, setCatId]   = useState("");

  const showToast = (msg) => setToast(msg);

  /* load */
  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [iRes, cRes, cartRes] = await Promise.allSettled([
        API.get("/items"),
        API.get("/items/categories"),
        API.get(`/cart/${auth.userId}`),
      ]);
      if (iRes.status === "fulfilled") setItems(Array.isArray(iRes.value.data) ? iRes.value.data : []);
      if (cRes.status === "fulfilled") setCats(Array.isArray(cRes.value.data) ? cRes.value.data : []);
      if (cartRes.status === "fulfilled") setCart(Array.isArray(cartRes.value.data) ? cartRes.value.data : []);
    } catch {}
    finally { setLoading(false); }
  }, [auth.userId]);

  useEffect(() => { loadData(); }, [loadData]);

  /* search */
  const doSearch = async () => {
    setLoading(true);
    try {
      const params = { query: q };
      if (minP) params.minPrice = minP;
      if (maxP) params.maxPrice = maxP;
      if (brand) params.brand = brand;
      if (catId) params.categoryId = catId;
      const res = await API.get("/search", { params });
      setItems(Array.isArray(res.data) ? res.data : []);
    } catch {
      // Don't leave stale results from a previous search on screen —
      // show "no results" instead of the last successful search's items.
      setItems([]);
      showToast("Search failed — showing no results");
    }
    finally { setLoading(false); }
  };

  const clearFilters = async () => {
    setQ(""); setMinP(""); setMaxP(""); setBrand(""); setCatId("");
    setLoading(true);
    try {
      const res = await API.get("/items");
      setItems(Array.isArray(res.data) ? res.data : []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  /* cart */
  const addToCart = async (item) => {
    try {
      const res = await API.post("/cart/add", { userId: auth.userId, itemId: item.id, quantity: 1 });
      setCart(prev => {
        const exists = prev.find(c=>c.item?.id===item.id);
        if (exists) return prev.map(c=>c.item?.id===item.id ? {...c,quantity:c.quantity+1} : c);
        return [...prev, res.data];
      });
      showToast(`"${item.title}" added to cart!`);
    } catch {}
  };

  const removeFromCart = async (cartItemId) => {
    try {
      await API.delete(`/cart/${cartItemId}`);
      setCart(prev=>prev.filter(c=>c.id!==cartItemId));
    } catch {}
  };

  const updateQty = async (cartItemId, qty) => {
    if (qty < 1) { removeFromCart(cartItemId); return; }
    try {
      const res = await API.put(`/cart/${cartItemId}`, { quantity: qty });
      setCart(prev=>prev.map(c=>c.id===cartItemId?res.data:c));
    } catch {}
  };

  const cartCount = cart.reduce((a,c)=>a+(c.quantity||0),0);
  const cartTotal = cart.reduce((a,c)=>a+(c.item?.price||0)*(c.quantity||0),0);

  return (
    <div style={css.page}>
      {/* Nav */}
      <nav style={css.nav}>
        <div style={css.navLeft}>
          <div style={css.navLogo}>
            <div style={css.logoBox}>🔍</div>
            <span style={css.logoName}>SearchSphere</span>
          </div>
        </div>
        <div style={css.navRight}>
          <div style={css.userChip}>
            <div style={css.avatar}>{auth?.username?.[0]?.toUpperCase()||"U"}</div>
            {auth?.username}
          </div>
          <button style={css.cartBtn(cartCount)} onClick={()=>setCartOpen(true)}>
            🛒 Cart
            {cartCount>0 && <span style={css.cartBadge}>{cartCount}</span>}
          </button>
          <button style={css.logoutBtn} onClick={onLogout}>🚪 Logout</button>
        </div>
      </nav>

      <div style={css.body}>
        {/* Hero */}
        <div style={css.hero}>
          <div style={css.heroGlow}/>
          <div style={css.heroTitle}>Welcome back, {auth?.username}! 👋</div>
          <div style={css.heroSub}>Explore {items.length} products across {cats.length} categories. Filter, discover, and add to cart.</div>
        </div>

        {/* Filters */}
        <div style={css.filterBar}>
          <div style={css.searchBox}>
            <div style={{...css.searchIconBox, cursor:"pointer"}} onClick={doSearch}>🔍</div>
            <input
              style={css.searchInput}
              placeholder="Search products, brands..."
              value={q}
              onChange={e=>setQ(e.target.value)}
              onKeyDown={e=>e.key==="Enter"&&doSearch()}
            />
          </div>
          <input style={css.filterInput} type="number" placeholder="Min ₹" value={minP} onChange={e=>setMinP(e.target.value)} />
          <input style={css.filterInput} type="number" placeholder="Max ₹" value={maxP} onChange={e=>setMaxP(e.target.value)} />
          <input style={css.filterInput} placeholder="Brand" value={brand} onChange={e=>setBrand(e.target.value)} />
          <select style={css.filterSelect} value={catId} onChange={e=>setCatId(e.target.value)}>
            <option value="">All Categories</option>
            {cats.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <button style={css.searchBtn} onClick={doSearch}>🔍 Search</button>
          <button style={css.clearBtn} onClick={clearFilters}>✕ Clear</button>
        </div>

        {/* Products grid */}
        {loading ? (
          <div style={{textAlign:"center",padding:60,color:"var(--text-muted)"}}>
            <div style={{width:40,height:40,borderRadius:"50%",border:"3px solid var(--border)",borderTop:"3px solid var(--accent)",animation:"spin 0.8s linear infinite",margin:"0 auto 12px"}}/>
            Loading products...
          </div>
        ) : items.length === 0 ? (
          <div style={css.emptyState}>
            <div style={css.emptyIcon}>📦</div>
            <div style={css.emptyMsg}>No products found. Try different filters.</div>
          </div>
        ) : (
          <div style={css.grid}>
            {items.map(item => (
              <ProductCard key={item.id} item={item} onAddToCart={addToCart} />
            ))}
          </div>
        )}
      </div>

      {/* Cart panel */}
      {cartOpen && (
        <>
          <div style={css.cartOverlay} onClick={()=>setCartOpen(false)} />
          <div style={css.cartPanel}>
            <div style={css.cartHeader}>
              <div>
                <div style={css.cartTitle}>🛒 Your Cart</div>
                <div style={{fontSize:12,color:"var(--text-muted)",marginTop:2}}>{cartCount} item{cartCount!==1?"s":""}</div>
              </div>
              <button style={css.cartClose} onClick={()=>setCartOpen(false)}>✕</button>
            </div>

            <div style={css.cartList}>
              {cart.length===0 ? (
                <div style={css.emptyCart}>
                  <div style={{fontSize:48,marginBottom:12}}>🛒</div>
                  <div style={{color:"var(--text-muted)",fontSize:14}}>Your cart is empty</div>
                  <div style={{color:"var(--text-muted)",fontSize:12,marginTop:6}}>Browse products and add some!</div>
                </div>
              ) : cart.map(ci=>(
                <div key={ci.id} style={css.cartItem}>
                  {ci.item?.imageUrl
                    ? <img src={ci.item.imageUrl} alt="" style={css.cartItemImg} onError={e=>{e.target.style.display="none";}} />
                    : <div style={css.cartItemPlaceholder}>📦</div>
                  }
                  <div style={css.cartItemInfo}>
                    <div style={css.cartItemTitle}>{ci.item?.title}</div>
                    <div style={css.cartItemPrice}>₹{((ci.item?.price||0)*(ci.quantity||1)).toFixed(2)}</div>
                    <div style={css.qtyRow}>
                      <button style={css.qtyBtn} onClick={()=>updateQty(ci.id,(ci.quantity||1)-1)}>−</button>
                      <span style={css.qtyNum}>{ci.quantity}</span>
                      <button style={css.qtyBtn} onClick={()=>updateQty(ci.id,(ci.quantity||1)+1)}>+</button>
                      <button style={css.removeBtn} onClick={()=>removeFromCart(ci.id)}>Remove</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={css.cartFooter}>
              <div style={css.cartTotal}>
                <div style={css.cartTotalLabel}>Total</div>
                <div style={css.cartTotalVal}>₹{cartTotal.toFixed(2)}</div>
              </div>
              <button style={css.checkoutBtn} onClick={()=>alert("Checkout flow coming soon!")}>
                Proceed to Checkout →
              </button>
            </div>
          </div>
        </>
      )}

      {toast && <Toast msg={toast} onDone={()=>setToast(null)} />}
    </div>
  );
}

/* ── Product Card ── */
function ProductCard({ item, onAddToCart }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      style={{
        ...css.card,
        transform: hov ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hov ? "0 12px 40px rgba(0,0,0,0.4), 0 0 0 1px rgba(56,189,248,0.2)" : "0 4px 12px rgba(0,0,0,0.2)",
      }}
      onMouseEnter={()=>setHov(true)}
      onMouseLeave={()=>setHov(false)}
    >
      {item.imageUrl
        ? <img src={item.imageUrl} alt={item.title} style={css.cardImg} onError={e=>{e.target.style.display="none";}}/>
        : <div style={css.cardImgPlaceholder}>📦</div>
      }
      <div style={css.cardBody}>
        {item.category && <div style={css.cardCat}>{item.category.name}</div>}
        <div style={css.cardTitle}>{item.title}</div>
        {item.brand && <div style={css.cardBrand}>{item.brand}</div>}
        <div style={css.cardPrice}>₹{item.price?.toFixed(2)}</div>
        <button
          style={{
            ...css.addCartBtn,
            background: hov
              ? "linear-gradient(135deg,#7c3aed,#38bdf8)"
              : "linear-gradient(135deg,#38bdf8,#f472b6)",
            boxShadow: hov ? "0 6px 20px rgba(56,189,248,0.5)" : "0 3px 12px rgba(56,189,248,0.3)",
          }}
          onClick={()=>onAddToCart(item)}
        >
          🛒 Add to Cart
        </button>
      </div>
    </div>
  );
}
