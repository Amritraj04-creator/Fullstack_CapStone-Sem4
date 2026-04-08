import { useState } from "react";

const ACCENT = "#F5B800";

export default function AddBtn({ onClick }) {
  const [added, setAdded] = useState(false);

  const handleClick = (e) => {
    e.stopPropagation();
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
    onClick && onClick();
  };

  return (
    <button onClick={handleClick} style={{
      background: ACCENT, border: "none", borderRadius: 8,
      padding: "8px 14px", cursor: "pointer",
      display: "flex", alignItems: "center", gap: 5,
      fontWeight: 700, fontSize: 13, color: "#1a1a1a",
      transition: "transform 0.15s",
      transform: added ? "scale(0.93)" : "scale(1)", flexShrink: 0,
    }}>
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
      </svg>
      {added ? "Added!" : "Add"}
    </button>
  );
}