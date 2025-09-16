import { useParams } from "react-router-dom";
import { addToCart } from "../lib/cart";

export default function Product() {
  const { sku } = useParams();

  // Bouton test pour ajouter au panier même sans base de données
  const add = () =>
    addToCart({
      sku: sku || "UNKNOWN",
      name: `Produit ${sku || "inconnu"}`,
      price: 59,
      qty: 1,
    });

  return (
    <section>
      <h1>Produit {sku}</h1>
      <p>Contenu en attente des données scrappées.</p>
      <button className="btn" onClick={add}>Ajouter au panier (placeholder)</button>
    </section>
  );
}
