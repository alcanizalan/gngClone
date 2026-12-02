import Link from "next/link";

import { requireAdmin } from "@/lib/supabase/admin";

export default async function ProductsPlistPage() {
  await requireAdmin();

  return (
    <div>
      <h1>All Plists</h1>
      <div>
        <Link href="/admin/products/products-plist">Products</Link>
        <Link href="/admin/users/users-plist">Users</Link>
      </div>
    </div>
  );
}