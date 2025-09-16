import { Link } from "react-router-dom";
import products from "../products";

export default function Shop() {
  const empty = products.length === 0;

  return (
    <section>
      <h1>Shop</h1>

      {empty ? (
        <>
          <p>Les produits arrivent (scraping en cours) 👀</p>
          <p>
            Pour tester, va sur <code>/product/ABC123</code> et clique “Ajouter au panier”.
          </p>
        </>
      ) : (
        <div className="grid">
          {products.map((p) => (
            <article key={p.sku} className="card">
              {p.image && (
                <img src={p.image} alt={p.model} style={{ width: "100%", borderRadius: 8 }} />
              )}
              <h3>{p.brand} {p.model}</h3>
              <p>{p.price} €</p>
              <Link to={`/product/${p.sku}`} className="btn">Voir</Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
