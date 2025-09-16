import { Link, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import { getCart, onCartChange } from "./lib/cart";

export default function App() {
  // nombre total d’articles dans le panier
  const [count, setCount] = useState(
    getCart().reduce((n, it) => n + it.qty, 0)
  );

  // écouter les changements du panier pour mettre à jour le compteur
  useEffect(() => {
    const unsub = onCartChange(() => {
      setCount(getCart().reduce((n, it) => n + it.qty, 0));
    });
    return unsub;
  }, []);

  return (
    <>
      <header className="header">
        <div className="container nav">
          <Link to="/" className="brand">Sneakr</Link>
          <nav style={{ marginLeft: "auto", display: "flex", gap: 12 }}>
            <Link to="/shop">Shop</Link>
            <Link to="/cart">Panier ({count})</Link>
            <Link to="/checkout">Checkout</Link>
          </nav>
        </div>
      </header>

      <main className="container" style={{ paddingTop: 16 }}>
        <Outlet />
      </main>

      <footer className="container" style={{ opacity: .7, fontSize: 12, padding: 24, textAlign: "center" }}>
        © Sneakr
      </footer>
    </>
  );
}
