import { useEffect, useState } from "react";
import { getCart, setQty, removeFromCart, clearCart, addToCart, total } from "../lib/cart";

export default function Cart() {
  const [items, setItems] = useState(getCart());
  const [sum, setSum] = useState(total());

  useEffect(() => {
    const sync = () => {
      setItems(getCart());
      setSum(total());
    };
    const handler = () => sync();
    window.addEventListener("cart:change", handler as any);
    sync();
    return () => window.removeEventListener("cart:change", handler as any);
  }, []);

  const addDemo = () =>
    addToCart({ sku: "DEMO-001", name: "Sneaker démo", price: 99, qty: 1 });

  if (items.length === 0) {
    return (
      <section>
        <h1>Panier</h1>
        <p>Ton panier est vide.</p>
        <button className="btn" onClick={addDemo}>➕ Ajouter un article de test</button>
      </section>
    );
  }

  return (
    <section>
      <h1>Panier</h1>
      <div className="grid">
        {items.map((it) => (
          <div key={it.sku} className="card">
            <h3>{it.name}</h3>
            <p>{it.price} €</p>
            <div className="row">
              <label>Qté</label>
              <input
                type="number"
                min={1}
                value={it.qty}
                onChange={(e) => setQty(it.sku, Number(e.target.value))}
                style={{ width: 80 }}
              />
              <button className="btn" onClick={() => removeFromCart(it.sku)}>
                Supprimer
              </button>
            </div>
          </div>
        ))}
      </div>

      <h2 style={{ marginTop: 16 }}>Total : {sum.toFixed(2)} €</h2>
      <div className="row" style={{ marginTop: 8 }}>
        <button className="btn" onClick={() => clearCart()}>Vider le panier</button>
      </div>
    </section>
  );
}
