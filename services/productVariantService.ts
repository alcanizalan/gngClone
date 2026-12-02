import { requireAdmin } from "@/lib/supabase/admin";

export async function getAllProductVariants() {
  const supabase = await requireAdmin();

  return supabase
    .from("product_variant")
    .select("id, price, stock, product(name, color(name)), size(name)");
}
