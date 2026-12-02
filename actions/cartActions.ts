
"use server";

import { revalidatePath } from "next/cache";
import { addItemToCart } from "@/services/cartService";

export async function addItemToCartAction(
    productId: string,
    sizeId: number,
    quantity: number
) {
    await addItemToCart(productId, sizeId, quantity);
    revalidatePath("/cart");
}
