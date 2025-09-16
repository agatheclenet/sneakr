// src/lib/cart.ts — panier simple stocké en localStorage

export type CartItem = {
    sku: string;     // identifiant produit
    name: string;    // nom affiché
    price: number;   // prix en euros (ex: 99)
    qty: number;     // quantité
  };
  
  const KEY = "sneakr-cart";
  
  // lire le panier
  export function getCart(): CartItem[] {
    try { return JSON.parse(localStorage.getItem(KEY) || "[]"); }
    catch { return []; }
  }
  
  // sauvegarder + notifier l'app
  function saveCart(items: CartItem[]) {
    localStorage.setItem(KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent("cart:change"));
  }
  
  // ajouter un article
  export function addToCart(item: CartItem) {
    const items = getCart();
    const i = items.findIndex(it => it.sku === item.sku);
    if (i >= 0) items[i].qty += item.qty;
    else items.push(item);
    saveCart(items);
  }
  
  // changer la quantité
  export function setQty(sku: string, qty: number) {
    const items = getCart().map(it => it.sku === sku ? { ...it, qty } : it);
    saveCart(items.filter(it => it.qty > 0));
  }
  
  // supprimer un article
  export function removeFromCart(sku: string) {
    saveCart(getCart().filter(it => it.sku !== sku));
  }
  
  // vider le panier
  export function clearCart() {
    saveCart([]);
  }
  
  // total en euros
  export function total() {
    return getCart().reduce((s, it) => s + it.price * it.qty, 0);
  }
  
  // hook pauvre : écouter les changements du panier
  export function onCartChange(cb: () => void) {
    window.addEventListener("cart:change", cb);
    return () => window.removeEventListener("cart:change", cb);
  }
  