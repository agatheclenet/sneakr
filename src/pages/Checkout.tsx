import { getCart, total, clearCart } from "../lib/cart";

export default function Checkout() {
  const items = getCart();
  const sum = total();

  if (items.length === 0) {
    return (
      <section>
        <h1>Checkout</h1>
        <p>Ton panier est vide.</p>
      </section>
    );
  }

  const confirm = () => {
    alert(`Commande confirmée ! Total: ${sum.toFixed(2)} €`);
    clearCart();
  };

  return (
    <section>
      <h1>Checkout</h1>
      <ul>
        {items.map((it) => (
          <li key={it.sku}>
            {it.qty} × {it.name} — {(it.price * it.qty).toFixed(2)} €
          </li>
        ))}
      </ul>
      <h2 style={{ marginTop: 8 }}>Total: {sum.toFixed(2)} €</h2>
      <button className="btn" onClick={confirm} style={{ marginTop: 12 }}>
        Confirmer la commande
      </button>
    </section>
  );
}
