import ProductCard from "../components/ProductCard";
import { PRODUCTS, CATEGORIES } from "../data/products";

const ACCENT = "#F5B800";

export default function HomePage({ dark, wishlist, setWishlist, onOpen }) {
  const featured = PRODUCTS.slice(0, 3);
  const topRated = [...PRODUCTS].sort((a, b) => b.rating - a.rating).slice(0, 3);

  const SectionHeader = ({ title, link = "See all" }) => (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
      <h2 style={{ fontSize: 19, fontWeight: 900, color: dark ? "#f0f0f0" : "#1a1a1a", margin: 0, letterSpacing: "-0.03em" }}>{title}</h2>
      <span style={{ fontSize: 13, color: ACCENT, cursor: "pointer", fontWeight: 700 }}>{link}</span>
    </div>
  );

  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      {/* Hero */}
      <div style={{ borderRadius: 18, overflow: "hidden", position: "relative", height: 250, marginBottom: 32, background: "linear-gradient(135deg,#1a1a2e 0%,#16213e 55%,#0f3460 100%)" }}>
        <img src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1000&q=80" alt="hero"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.3 }} />
        <div style={{ position: "relative", zIndex: 1, padding: "44px 40px" }}>
          <p style={{ fontSize: 11, color: ACCENT, letterSpacing: "0.12em", textTransform: "uppercase", margin: "0 0 8px", fontWeight: 700 }}>Micro interactions · smooth UI</p>
          <h1 style={{ fontSize: 34, fontWeight: 900, color: "#fff", margin: "0 0 8px", letterSpacing: "-0.04em" }}>Build your wishlist.</h1>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.65)", margin: "0 0 22px" }}>Save items, compare later, and keep momentum.</p>
          <div style={{ display: "flex", gap: 10 }}>
            <button style={{ background: ACCENT, border: "none", borderRadius: 9, padding: "10px 22px", fontWeight: 800, fontSize: 14, color: "#1a1a1a", cursor: "pointer" }}>Explore categories</button>
            <button style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.25)", borderRadius: 9, padding: "10px 22px", fontWeight: 600, fontSize: 14, color: "#fff", cursor: "pointer" }}>Open cart</button>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div style={{ marginBottom: 36 }}>
        <SectionHeader title="Shop by category" link="Browse all" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 10 }}>
          {CATEGORIES.map((cat) => (
            <div key={cat} style={{ background: dark ? "#1c1c1c" : "#fff", border: `1px solid ${dark ? "#2a2a2a" : "#efefef"}`, borderRadius: 12, padding: "14px 10px", cursor: "pointer", textAlign: "center", transition: "transform 0.15s, box-shadow 0.15s" }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = dark ? "0 6px 18px rgba(0,0,0,0.4)" : "0 6px 18px rgba(0,0,0,0.08)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: dark ? "#eee" : "#1a1a1a", margin: "0 0 3px" }}>{cat}</p>
              <p style={{ fontSize: 11, color: ACCENT, margin: "0 0 9px", fontWeight: 600 }}>Browse deals</p>
              <div style={{ height: 3, background: ACCENT, borderRadius: 2, width: "55%", margin: "0 auto" }} />
            </div>
          ))}
        </div>
      </div>

      {/* Featured */}
      <div style={{ marginBottom: 36 }}>
        <SectionHeader title="Featured for you" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {featured.map((p) => <ProductCard key={p.id} product={p} dark={dark} wishlist={wishlist} setWishlist={setWishlist} onOpen={onOpen} />)}
        </div>
      </div>

      {/* Top Rated */}
      <div style={{ marginBottom: 16 }}>
        <SectionHeader title="Top rated" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {topRated.map((p) => <ProductCard key={p.id} product={p} dark={dark} wishlist={wishlist} setWishlist={setWishlist} onOpen={onOpen} />)}
        </div>
      </div>
    </div>
  );
}