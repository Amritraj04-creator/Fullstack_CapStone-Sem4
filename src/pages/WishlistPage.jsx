import ProductCard from "../components/ProductCard";
import { PRODUCTS } from "../data/products";

export default function WishlistPage({ dark, wishlist, setWishlist, onOpen }) {
  const items = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ marginBottom: 22 }}>
        <h2 style={{ fontSize: 22, fontWeight: 900, color: dark ? "#f0f0f0" : "#1a1a1a", margin: "0 0 4px", letterSpacing: "-0.04em" }}>Wishlist</h2>
        <p style={{ fontSize: 14, color: dark ? "#888" : "#999", margin: 0 }}>Save products for later and keep a short list.</p>
      </div>

      {items.length === 0 ? (
        <div style={{ textAlign: "center", padding: "100px 0", color: dark ? "#555" : "#ccc" }}>
          <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" style={{ display: "block", margin: "0 auto 14px" }}>
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
          <p style={{ fontSize: 16, fontWeight: 600 }}>Your wishlist is empty.</p>
          <p style={{ fontSize: 13, marginTop: 6 }}>Tap the ♡ on any product to save it here.</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16 }}>
          {items.map((p) => <ProductCard key={p.id} product={p} dark={dark} wishlist={wishlist} setWishlist={setWishlist} onOpen={onOpen} />)}
        </div>
      )}
    </div>
  );
}