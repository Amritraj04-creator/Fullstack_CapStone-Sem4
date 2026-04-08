import ProductCard from "../components/ProductCard";
import { PRODUCTS } from "../data/products";

const ACCENT = "#F5B800";

export default function AccountPage({ dark, wishlist, setWishlist, onOpen }) {
  const wishItems = PRODUCTS.filter((p) => wishlist.includes(p.id)).slice(0, 4);
  const recentItems = PRODUCTS.slice(1, 4);

  const SectionHeader = ({ title, link = "View all" }) => (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
      <h3 style={{ fontSize: 17, fontWeight: 800, color: dark ? "#f0f0f0" : "#1a1a1a", margin: 0 }}>{title}</h3>
      <span style={{ fontSize: 13, color: ACCENT, cursor: "pointer", fontWeight: 700 }}>{link}</span>
    </div>
  );

  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      {/* Profile */}
      <div style={{ background: dark ? "#1c1c1c" : "#fff", border: `1px solid ${dark ? "#2a2a2a" : "#efefef"}`, borderRadius: 14, padding: "20px 24px", marginBottom: 28, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ flex: 1 }}>
          <h2 style={{ fontSize: 20, fontWeight: 900, color: dark ? "#f0f0f0" : "#1a1a1a", margin: "0 0 4px", letterSpacing: "-0.03em" }}>Account</h2>
          <p style={{ fontSize: 13, color: dark ? "#888" : "#999", margin: "0 0 18px" }}>Manage your demo profile and saved items.</p>
          <div style={{ background: dark ? "#111" : "#f8f8f6", borderRadius: 10, padding: "12px 16px", display: "inline-block" }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: dark ? "#eee" : "#333", margin: "0 0 2px" }}>Profile</p>
            <p style={{ fontSize: 12, color: dark ? "#666" : "#aaa", margin: 0 }}>Auth is frontend only and stored in your browser.</p>
          </div>
        </div>
        <button style={{ background: "none", border: `1px solid ${dark ? "#333" : "#ddd"}`, borderRadius: 9, padding: "7px 16px", fontSize: 13, fontWeight: 600, color: dark ? "#ccc" : "#555", cursor: "pointer", flexShrink: 0 }}>Sign out</button>
      </div>

      {/* Wishlist */}
      <div style={{ marginBottom: 30 }}>
        <SectionHeader title="Wishlist" />
        {wishItems.length === 0
          ? <p style={{ fontSize: 14, color: dark ? "#555" : "#bbb", padding: "16px 0" }}>Nothing saved yet — heart an item to start.</p>
          : <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 14 }}>
              {wishItems.map((p) => <ProductCard key={p.id} product={p} dark={dark} wishlist={wishlist} setWishlist={setWishlist} onOpen={onOpen} compact />)}
            </div>}
      </div>

      {/* Recently Viewed */}
      <div>
        <SectionHeader title="Recently viewed" link="Shop more" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 14 }}>
          {recentItems.map((p) => <ProductCard key={p.id} product={p} dark={dark} wishlist={wishlist} setWishlist={setWishlist} onOpen={onOpen} compact />)}
        </div>
      </div>
    </div>
  );
}