export default function WishBtn({ id, wishlist, setWishlist, dark }) {
  const inWish = wishlist.includes(id);

  const toggle = (e) => {
    e.stopPropagation();
    setWishlist((w) => inWish ? w.filter((x) => x !== id) : [...w, id]);
  };

  return (
    <button onClick={toggle}
      style={{
        background: dark ? "rgba(255,255,255,0.10)" : "rgba(255,255,255,0.85)",
        border: "none", borderRadius: 8, width: 34, height: 34,
        cursor: "pointer", display: "flex", alignItems: "center",
        justifyContent: "center", flexShrink: 0,
        backdropFilter: "blur(4px)", transition: "transform 0.15s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}>
      <svg width="15" height="15" viewBox="0 0 24 24"
        fill={inWish ? "#e74c3c" : "none"}
        stroke={inWish ? "#e74c3c" : dark ? "#aaa" : "#555"} strokeWidth="2">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    </button>
  );
}