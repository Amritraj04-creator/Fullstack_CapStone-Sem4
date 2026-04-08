import Stars from "./Stars";
import AddBtn from "./AddBtn";
import WishBtn from "./WishBtn";

export default function ProductCard({ product, dark, wishlist, setWishlist, onOpen, compact = false }) {
  const formatPrice = (p) => "₹" + p.toLocaleString("en-IN", { minimumFractionDigits: 2 });

  return (
    <div onClick={() => onOpen(product)} style={{
      background: dark ? "#1c1c1c" : "#ffffff",
      border: `1px solid ${dark ? "#2a2a2a" : "#efefef"}`,
      borderRadius: 14, overflow: "hidden", cursor: "pointer",
      transition: "transform 0.18s, box-shadow 0.18s",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "translateY(-4px)";
      e.currentTarget.style.boxShadow = dark ? "0 12px 32px rgba(0,0,0,0.5)" : "0 12px 32px rgba(0,0,0,0.1)";
    }}
    onMouseLeave={(e) => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>

      <div style={{ position: "relative", height: compact ? 160 : 200, overflow: "hidden", background: dark ? "#111" : "#f5f5f5" }}>
        <img src={product.image} alt={product.name}
          style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.3s" }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "")} />
        <div style={{ position: "absolute", top: 8, right: 8 }}>
          <WishBtn id={product.id} wishlist={wishlist} setWishlist={setWishlist} dark={dark} />
        </div>
      </div>

      <div style={{ padding: "12px 14px 14px" }}>
        <p style={{ fontSize: 10, fontWeight: 700, color: dark ? "#888" : "#aaa", margin: "0 0 3px", letterSpacing: "0.06em", textTransform: "uppercase" }}>
          {product.brand}
        </p>
        <p style={{ fontSize: 13, fontWeight: 600, color: dark ? "#f0f0f0" : "#1a1a1a", margin: "0 0 7px", lineHeight: 1.4, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
          {product.name}
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 10 }}>
          <Stars rating={product.rating} size={12} />
          <span style={{ fontSize: 12, color: dark ? "#888" : "#aaa" }}>{product.rating}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
          <span style={{ fontSize: 15, fontWeight: 800, color: dark ? "#f0f0f0" : "#1a1a1a" }}>
            {formatPrice(product.price)}
          </span>
          <AddBtn />
        </div>
      </div>
    </div>
  );
}