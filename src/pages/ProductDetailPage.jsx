import { useState } from "react";
import Stars from "../components/Stars";
import WishBtn from "../components/WishBtn";
import ProductCard from "../components/ProductCard";
import { PRODUCTS } from "../data/products";

const ACCENT = "#F5B800";

export default function ProductDetailPage({ product, dark, wishlist, setWishlist, goBack }) {
  const [activeImg, setActiveImg] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);
  const formatPrice = (p) => "₹" + p.toLocaleString("en-IN", { minimumFractionDigits: 2 });

  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      {/* Breadcrumb */}
      <p style={{ fontSize: 13, color: dark ? "#888" : "#999", margin: "0 0 22px" }}>
        <span onClick={goBack} style={{ cursor: "pointer", color: ACCENT, fontWeight: 600 }}>Shop</span>
        <span style={{ margin: "0 6px" }}>/</span>
        <span style={{ color: dark ? "#ccc" : "#555" }}>{product.name}</span>
      </p>

      {/* Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36, marginBottom: 42 }}>
        {/* Images */}
        <div>
          <div style={{ borderRadius: 16, overflow: "hidden", marginBottom: 10, background: dark ? "#1c1c1c" : "#f0f0ee", height: 340 }}>
            <img src={product.images[activeImg] || product.image} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          {product.images.length > 1 && (
            <div style={{ display: "flex", gap: 8 }}>
              {product.images.map((img, i) => (
                <div key={i} onClick={() => setActiveImg(i)} style={{ width: 66, height: 66, borderRadius: 9, overflow: "hidden", cursor: "pointer", border: `2.5px solid ${activeImg === i ? ACCENT : "transparent"}`, transition: "border-color 0.15s", flexShrink: 0 }}>
                  <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <p style={{ fontSize: 11, fontWeight: 700, color: ACCENT, letterSpacing: "0.09em", textTransform: "uppercase", margin: "0 0 7px" }}>{product.brand} · {product.category}</p>
          <h1 style={{ fontSize: 26, fontWeight: 900, color: dark ? "#f0f0f0" : "#1a1a1a", margin: "0 0 12px", letterSpacing: "-0.04em", lineHeight: 1.3 }}>{product.name}</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
            <Stars rating={product.rating} size={16} />
            <span style={{ fontSize: 14, fontWeight: 700, color: dark ? "#ddd" : "#333" }}>{product.rating}</span>
            <span style={{ fontSize: 13, color: dark ? "#666" : "#bbb" }}>({product.reviews.toLocaleString()} reviews)</span>
          </div>
          <p style={{ fontSize: 11, color: dark ? "#777" : "#aaa", margin: "0 0 5px", textTransform: "uppercase", fontWeight: 600, letterSpacing: "0.05em" }}>Price</p>
          <p style={{ fontSize: 30, fontWeight: 900, color: dark ? "#f0f0f0" : "#1a1a1a", margin: "0 0 20px", letterSpacing: "-0.04em" }}>{formatPrice(product.price)}</p>

          <div style={{ display: "flex", gap: 10, marginBottom: 26 }}>
            <WishBtn id={product.id} wishlist={wishlist} setWishlist={setWishlist} dark={dark} />
            <button onClick={() => { setAddedToCart(true); setTimeout(() => setAddedToCart(false), 1500); }}
              style={{ flex: 1, background: ACCENT, border: "none", borderRadius: 10, padding: "13px 0", fontWeight: 800, fontSize: 15, color: "#1a1a1a", cursor: "pointer", transition: "transform 0.15s", transform: addedToCart ? "scale(0.97)" : "scale(1)" }}>
              {addedToCart ? "✓ Added to cart!" : "🛒 Add to cart"}
            </button>
          </div>

          <div style={{ background: dark ? "#1c1c1c" : "#f8f8f6", borderRadius: 12, padding: "18px 20px" }}>
            <p style={{ fontSize: 13, fontWeight: 800, color: dark ? "#ddd" : "#222", margin: "0 0 9px" }}>Description</p>
            <p style={{ fontSize: 14, color: dark ? "#aaa" : "#666", margin: "0 0 14px", lineHeight: 1.65 }}>{product.description}</p>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {product.tags.map((t) => (
                <span key={t} style={{ background: dark ? "#2a2a2a" : "#eaeae8", color: dark ? "#bbb" : "#555", fontSize: 11, padding: "4px 11px", borderRadius: 20, fontWeight: 700 }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h3 style={{ fontSize: 17, fontWeight: 800, color: dark ? "#f0f0f0" : "#1a1a1a", margin: 0 }}>Recently viewed</h3>
          <span style={{ fontSize: 13, color: ACCENT, cursor: "pointer", fontWeight: 700 }}>Shop more</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 14 }}>
          {related.map((p) => <ProductCard key={p.id} product={p} dark={dark} wishlist={wishlist} setWishlist={setWishlist} onOpen={() => {}} compact />)}
        </div>
      </div>
    </div>
  );
}