import { requireAdmin } from "@/lib/supabase/admin";

export default async function AdminCardPage() {
  await requireAdmin();
  return <h1>Ficha de producto</h1>;
}
