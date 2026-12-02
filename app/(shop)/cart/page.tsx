import { Suspense } from "react";
import Cart from "./_components/cart";

export default function CartPage() {
  return (
    <main>
      <h1>Carrito</h1>
      <Suspense fallback={<p>Cargando carrito…</p>}>
        <Cart />
      </Suspense>
    </main>
  );
}
