import Link from "next/link";
import { getActiveCart } from "@/services/cartService";

const currency = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" });

export default async function Cart() {
  const { status, items } = await getActiveCart();

  if (status === "signed-out") return <p><Link href="/login">Inicia sesión</Link> para ver tu carrito.</p>;
  if (status === "error") return <p role="alert">No se pudo cargar el carrito.</p>;
  if (items.length === 0) return <p>Tu carrito está vacío. <Link href="/view-all">Ver catálogo</Link></p>;

  return (
    <ul>
      {items.map(({ id, quantity, product_variant: variant }) => (
        <li key={id}>
          {variant?.product?.name ?? "Producto no disponible"}
          {variant?.size?.name && ` · ${variant.size.name}`}
          {" · "}Cantidad: {quantity}
          {variant && ` · ${currency.format(variant.offer_price ?? variant.price)} por unidad`}
        </li>
      ))}
    </ul>
  );
}
