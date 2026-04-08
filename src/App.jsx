import { useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import WishlistPage from "./pages/WishlistPage";
import AccountPage from "./pages/AccountPage";
import ProductDetailPage from "./pages/ProductDetailPage";

export default function App() {
  const [page, setPage] = useState("home");
  const [dark, setDark] = useState(false);
  const [wishlist, setWishlist] = useState([1, 3, 6, 7, 5]);
  const [activeProduct, setActiveProduct] = useState(null);
  const [cartCount] = useState(2);

  const handleOpen = (product) => {
    setActiveProduct(product);
    setPage("detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div style={{ minHeight: "100vh", background: dark ? "#0d0d0d" : "#f5f5f3", color: dark ? "#f0f0f0" : "#1a1a1a", fontFamily: "'Sora', 'Helvetica Neue', Arial, sans-serif", transition: "background 0.25s" }}>
      <Navbar page={page} setPage={setPage} dark={dark} setDark={setDark} wishlist={wishlist} cartCount={cartCount} />

      <div style={{ maxWidth: 1220, margin: "0 auto", padding: "26px 24px 60px", display: "flex", gap: 20, alignItems: "flex-start" }}>
        <Sidebar page={page} setPage={setPage} dark={dark} />

        {page === "home" && <HomePage dark={dark} wishlist={wishlist} setWishlist={setWishlist} onOpen={handleOpen} />}
        {page === "shop" && <ShopPage dark={dark} wishlist={wishlist} setWishlist={setWishlist} onOpen={handleOpen} />}
        {page === "wishlist" && <WishlistPage dark={dark} wishlist={wishlist} setWishlist={setWishlist} onOpen={handleOpen} />}
        {page === "account" && <AccountPage dark={dark} wishlist={wishlist} setWishlist={setWishlist} onOpen={handleOpen} />}
        {page === "detail" && activeProduct && <ProductDetailPage product={activeProduct} dark={dark} wishlist={wishlist} setWishlist={setWishlist} goBack={() => { setPage("shop"); setActiveProduct(null); }} />}
        {page === "cart" && (
          <div style={{ flex: 1, textAlign: "center", padding: "80px 0", color: dark ? "#555" : "#ccc" }}>
            <p style={{ fontSize: 16, fontWeight: 600 }}>Cart — coming soon!</p>
          </div>
        )}
      </div>

      <footer style={{ borderTop: `1px solid ${dark ? "#1e1e1e" : "#e8e8e6"}`, padding: "14px 28px", display: "flex", justifyContent: "space-between" }}>
        <span style={{ fontSize: 12, color: dark ? "#444" : "#bbb" }}>© 2026 AuraMart</span>
        <span style={{ fontSize: 12, color: "#F5B800", fontWeight: 600 }}>React + Vite</span>
      </footer>
    </div>
  );
}