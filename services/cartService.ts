
import { createClient } from "@/lib/supabase/server";

export async function addItemToCart(
    productId: string,
    sizeId: number,
    quantity: number
) {
    const supabase = await createClient();

    const {
        data: { user },
        error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
        throw new Error("User not authenticated");
    }

    if (!Number.isInteger(quantity) || quantity <= 0) {
        throw new Error("Invalid quantity");
    }

    // 1. Buscar la variante correspondiente al producto y la talla.
    const { data: variant, error: variantError } = await supabase
        .from("product_variant")
        .select("id, stock")
        .eq("product_id", productId)
        .eq("size_id", sizeId)
        .single();

    if (variantError || !variant) {
        throw new Error(
            "Error fetching product variant: " +
            (variantError?.message ?? "Variant not found")
        );
    }

    if (variant.stock < quantity) {
        throw new Error("Not enough stock");
    }

    // 2. Buscar el carrito activo del usuario.
    const { data: existingCart, error: cartError } = await supabase
        .from("cart")
        .select("id")
        .eq("user_id", user.id)
        .eq("state", "active")
        .maybeSingle();

    if (cartError) {
        throw new Error("Error fetching cart: " + cartError.message);
    }

    let cartId = existingCart?.id;

    // 3. Crear un carrito si todavía no existe.

    
    if (!cartId) {
        const { data: newCart, error: newCartError } = await supabase
            .from("cart")
            .insert({
                user_id: user.id,
                state: "active",
            })
            .select("id")
            .single();

        if (newCartError || !newCart) {
            throw new Error(
                "Error creating cart: " +
                (newCartError?.message ?? "Cart not created")
            );
        }

        cartId = newCart.id;
    }

    // 4. Asociar el producto al carrito.
    const { data: cartData, error: cartProductError } = await supabase
        .from("cart_product")
        .insert({
            cart_id: cartId,
            product_id: productId,
            variant_id: variant.id,
            quantity,
        })
        .select()
        .single();

    if (cartProductError) {
        throw new Error(
            "Error adding item to cart: " + cartProductError.message
        );
    }

    return { data: cartData, error: null };
}

type CartItem = {
    id: string;
    quantity: number;
    product_variant: {
        price: number;
        offer_price: number | null;
        product: { name: string } | null;
        size: { name: string } | null;
    } | null;
};

export async function getActiveCart() {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError && authError.name !== "AuthSessionMissingError") {
        console.error("Error verifying cart session:", authError);
        return { status: "error", items: [] } as const;
    }
    if (!user) return { status: "signed-out", items: [] } as const;

    const { data, error } = await supabase
        .from("cart")
        .select("cart_product(id, quantity, product_variant(price, offer_price, product(name), size(name)))")
        .eq("user_id", user.id)
        .eq("state", "active")
        .maybeSingle()
        .overrideTypes<{ cart_product: CartItem[] }, { merge: false }>();

    if (error) {
        console.error("Error loading cart:", error);
        return { status: "error", items: [] } as const;
    }

    return { status: "success", items: data?.cart_product ?? [] } as const;
}
