import { cache } from "react";
import { notFound, redirect } from "next/navigation";
import { createClient } from "./server";

export const requireAdmin = cache(async () => {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) redirect("/login");
  if (user.app_metadata.role !== "admin") notFound();

  return supabase;
});
