import { useState } from "react";

const ACCENT = "#F5B800";

export default function Navbar({ page, setPage, dark, setDark, wishlist, cartCount }) {
  const [search, setSearch] = useState("");

  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 100,
      background: dark ? "rgba(10,10,10,0.96)" : "rgba(255,255,255,0.96)",
      backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)",
      borderBottom: `1px solid ${dark ? "#222" : "#ebebeb"}`,
      padding: "0 28px", height: 58,
      display: "flex", alignItems: "center", gap: 14,
    }}>
      {/* Logo */}
      <div onClick={() => setPage("home")} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", flexShrink: 0, userSelect: "none" }}>
        <div style={{ width: 34, height: 34, borderRadius: 9, background: ACCENT, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 15, color: "#1a1a1a" }}>A</div>
        <span style={{ fontWeight: 900, fontSize: 17, color: dark ? "#f0f0f0" : "#1a1a1a", letterSpacing: "-0.04em" }}>AuraMart</span>
      </div>

      {/* Search */}
      <div style={{ flex: 1, display: "flex", gap: 6, maxWidth: 400 }}>
        <input value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products, brands, categories..."
          style={{ flex: 1, fontSize: 13, padding: "7px 13px", borderRadius: 9, border: `1px solid ${dark ? "#333" : "#ddd"}`, background: dark ? "#1a1a1a" : "#f5f5f3", color: dark ? "#eee" : "#333", outline: "none" }}
          onFocus={(e) => (e.target.style.borderColor = ACCENT)}
          onBlur={(e) => (e.target.style.borderColor = dark ? "#333" : "#ddd")} />
        <button style={{ background: ACCENT, border: "none", borderRadius: 9, padding: "7px 16px", fontWeight: 700, fontSize: 13, color: "#1a1a1a", cursor: "pointer" }}>
          Search
        </button>
      </div>

      {/* Right nav */}
      <div style={{ display: "flex", alignItems: "center", gap: 2, marginLeft: "auto" }}>
        {["shop", "wishlist"].map((key) => (
          <button key={key} onClick={() => setPage(key)} style={{
            background: "none", border: "none", cursor: "pointer", padding: "6px 10px",
            borderRadius: 8, fontSize: 14, fontWeight: page === key ? 700 : 500,
            color: page === key ? ACCENT : dark ? "#ccc" : "#555",
            display: "flex", alignItems: "center", gap: 5, textTransform: "capitalize",
          }}>
            {key}
            {key === "wishlist" && wishlist.length > 0 && (
              <span style={{ background: ACCENT, color: "#1a1a1a", borderRadius: 20, fontSize: 10, fontWeight: 800, padding: "1px 6px" }}>{wishlist.length}</span>
            )}
          </button>
        ))}

        <button onClick={() => setPage("account")} style={{ background: "none", border: "none", cursor: "pointer", padding: "6px 10px", borderRadius: 8, fontSize: 14, fontWeight: page === "account" ? 700 : 500, color: page === "account" ? ACCENT : dark ? "#ccc" : "#555", display: "flex", alignItems: "center", gap: 5 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          Sparsh chauhan
        </button>

        <button onClick={() => setDark((d) => !d)} style={{ background: "none", border: "none", cursor: "pointer", padding: 7, borderRadius: 8, color: dark ? "#ccc" : "#555", display: "flex" }}>
          {dark
            ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
            : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>}
        </button>

        <button onClick={() => setPage("cart")} style={{ background: "none", border: "none", cursor: "pointer", padding: "6px 10px", borderRadius: 8, fontSize: 14, fontWeight: page === "cart" ? 700 : 500, color: page === "cart" ? ACCENT : dark ? "#ccc" : "#555", display: "flex", alignItems: "center", gap: 5 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          Cart
          {cartCount > 0 && <span style={{ background: ACCENT, color: "#1a1a1a", borderRadius: 20, fontSize: 10, fontWeight: 800, padding: "1px 6px" }}>{cartCount}</span>}
        </button>
      </div>
    </header>
  );
}