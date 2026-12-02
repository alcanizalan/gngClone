


import { requireAdmin } from "@/lib/supabase/admin";

export default async function UsersPlistPage() {
  await requireAdmin();
  return (
    <div>
      <h1>Usuarios</h1>
      {/* Add your products list content here */}
    </div>
  );
}