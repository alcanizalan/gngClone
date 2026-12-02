"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { addItemToCartAction } from "@/actions/cartActions";
import type { Product } from "@/types/ProductType";
import { getProductSizes } from "@/utils/product-helpers";
import styles from "./button-add-to-cart.module.css";

function SubmitButton({ available }: { available: boolean }) {
  const { pending } = useFormStatus();

  return (
    <button type="submit" className={styles.addToCartButton} disabled={pending || !available}>
      {pending ? "Añadiendo…" : "Añadir al carrito"}
    </button>
  );
}

export default function ButtonAddToCart({ initialProduct }: { initialProduct: Product }) {
  const { sizes } = getProductSizes(initialProduct);
  const available = sizes.some((size) => size.hasStock);
  const [message, setMessage] = useState("");

  async function handleAddToCart(formData: FormData) {
    const size = formData.get("size");
    setMessage("");

    if (typeof size !== "string" || !size) {
      setMessage("Selecciona una talla.");
      return;
    }

    try {
      await addItemToCartAction(initialProduct.id, Number(size), 1);
      setMessage("Producto añadido al carrito.");
    } catch {
      setMessage("No se pudo añadir el producto. Comprueba que has iniciado sesión y que queda stock.");
    }
  }

  return (
    <form action={handleAddToCart} className={styles.addToCartForm}>
      {sizes.map((item) => (
        <label key={item.sizeId}>
          {item.size}
          <input type="radio" name="size" value={item.sizeId} disabled={!item.hasStock} required />
        </label>
      ))}
      <SubmitButton available={available} />
      {!available && <p>Sin stock.</p>}
      <p className={styles.message} role="status">{message}</p>
    </form>
  );
}
