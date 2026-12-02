import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ButtonLogout from "@/components/ui/button-logout/button-logout";

async function ProfileDetails() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) redirect("/login");

  return (
    <div>
      <p>Correo electrónico: {user.email}</p>
      <p>Nombre: {user.user_metadata.name}</p>
      <p>Type: {user.user_metadata.type}</p>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <main>
      <h1>Mi cuenta</h1>
      <Suspense fallback={<p>Cargando perfil…</p>}>
        <ProfileDetails />
        <ButtonLogout />
      </Suspense>
    </main>
  );
}
