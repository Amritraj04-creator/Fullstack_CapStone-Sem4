import { CATEGORIES } from "../data/products";

const ACCENT = "#F5B800";

export default function Sidebar({ page, setPage, dark }) {
  const linkStyle = (active) => ({
    padding: "7px 10px", borderRadius: 9, cursor: "pointer",
    fontSize: 14, fontWeight: active ? 700 : 400,
    color: active ? ACCENT : dark ? "#ddd" : "#333",
    background: active ? (dark ? "#2a2a2a" : "#efefeb") : "transparent",
    marginBottom: 2, transition: "background 0.15s, color 0.15s", userSelect: "none",
  });

  return (
    <aside style={{
      width: 186, flexShrink: 0,
      background: dark ? "#141414" : "#f8f8f6",
      border: `1px solid ${dark ? "#222" : "#efefef"}`,
      borderRadius: 14, padding: "18px 14px 20px",
      height: "fit-content", position: "sticky", top: 74,
    }}>
      <p style={{ fontSize: 10, fontWeight: 700, color: dark ? "#555" : "#bbb", letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 8px 10px" }}>Browse</p>
      <div onClick={() => setPage("account")} style={linkStyle(page === "account")}>Account</div>
      <div onClick={() => setPage("shop")} style={linkStyle(page === "shop")}>All products</div>

      <p style={{ fontSize: 10, fontWeight: 700, color: dark ? "#555" : "#bbb", letterSpacing: "0.08em", textTransform: "uppercase", margin: "14px 0 8px 10px" }}>Categories</p>
      {CATEGORIES.map((cat) => (
        <div key={cat} onClick={() => setPage("shop")} style={{ padding: "6px 10px", borderRadius: 9, cursor: "pointer", fontSize: 13, color: dark ? "#bbb" : "#555", marginBottom: 1, transition: "background 0.12s" }}
          onMouseEnter={(e) => (e.currentTarget.style.background = dark ? "#222" : "#ebebeb")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
          {cat}
        </div>
      ))}
    </aside>
  );
}