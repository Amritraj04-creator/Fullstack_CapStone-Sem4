import { useState } from "react";
import ProductCard from "../components/ProductCard";
import { PRODUCTS, CATEGORIES } from "../data/products";

const ACCENT = "#F5B800";

export default function ShopPage({ dark, wishlist, setWishlist, onOpen }) {
  const [category, setCategory] = useState("All");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(20000);
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState("Featured");

  const filtered = PRODUCTS
    .filter((p) => (category === "All" || p.category === category) && p.price >= minPrice && p.price <= maxPrice && p.rating >= minRating)
    .sort((a, b) => sort === "Price: Low to High" ? a.price - b.price : sort === "Price: High to Low" ? b.price - a.price : sort === "Rating" ? b.rating - a.rating : 0);

  const inputStyle = { width: "100%", fontSize: 13, padding: "7px 10px", borderRadius: 9, border: `1px solid ${dark ? "#333" : "#ddd"}`, background: dark ? "#111" : "#f5f5f3", color: dark ? "#eee" : "#333", outline: "none" };
  const labelStyle = { fontSize: 11, fontWeight: 700, color: dark ? "#777" : "#aaa", letterSpacing: "0.06em", textTransform: "uppercase", display: "block", marginBottom: 7 };

  return (
    <div style={{ flex: 1, minWidth: 0, display: "flex", gap: 22 }}>
      {/* Filters */}
      <div style={{ width: 210, flexShrink: 0 }}>
        <div style={{ background: dark ? "#1c1c1c" : "#fff", border: `1px solid ${dark ? "#2a2a2a" : "#efefef"}`, borderRadius: 14, padding: "18px 16px", position: "sticky", top: 74 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <h3 style={{ fontSize: 15, fontWeight: 800, color: dark ? "#eee" : "#1a1a1a", margin: 0 }}>Filters</h3>
            <span onClick={() => { setCategory("All"); setMinPrice(0); setMaxPrice(20000); setMinRating(0); setSort("Featured"); }} style={{ fontSize: 12, color: ACCENT, cursor: "pointer", fontWeight: 600 }}>Reset</span>
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} style={inputStyle}>
              <option>All</option>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Price range (₹)</label>
            <div style={{ display: "flex", gap: 8 }}>
              <input type="number" value={minPrice} onChange={(e) => setMinPrice(+e.target.value)} placeholder="Min" style={{ ...inputStyle, width: 0, flex: 1 }} />
              <input type="number" value={maxPrice} onChange={(e) => setMaxPrice(+e.target.value)} placeholder="Max" style={{ ...inputStyle, width: 0, flex: 1 }} />
            </div>
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Min rating: {minRating.toFixed(1)} ★</label>
            <input type="range" min="0" max="5" step="0.5" value={minRating} onChange={(e) => setMinRating(+e.target.value)} style={{ width: "100%", accentColor: ACCENT }} />
          </div>

          <div>
            <label style={labelStyle}>Sort by</label>
            <select value={sort} onChange={(e) => setSort(e.target.value)} style={inputStyle}>
              {["Featured", "Price: Low to High", "Price: High to Low", "Rating"].map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ marginBottom: 18 }}>
          <h2 style={{ fontSize: 22, fontWeight: 900, color: dark ? "#f0f0f0" : "#1a1a1a", margin: "0 0 4px", letterSpacing: "-0.04em" }}>Shop</h2>
          <p style={{ fontSize: 14, color: dark ? "#888" : "#999", margin: 0 }}>Filter, sort, and discover premium picks</p>
        </div>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: dark ? "#555" : "#ccc" }}>
            <p style={{ fontSize: 16, fontWeight: 600 }}>No products match your filters.</p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
            {filtered.map((p) => <ProductCard key={p.id} product={p} dark={dark} wishlist={wishlist} setWishlist={setWishlist} onOpen={onOpen} compact />)}
          </div>
        )}
        <p style={{ fontSize: 12, color: dark ? "#444" : "#ccc", marginTop: 22 }}>Showing {filtered.length} of {PRODUCTS.length} products</p>
      </div>
    </div>
  );
}