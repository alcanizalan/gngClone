"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function login(formData: FormData) {
  const email = formData.get("email");
  const password = formData.get("password");

  if (typeof email !== "string" || !email.trim() || typeof password !== "string" || !password) {
    redirect("/login?error=credentials");
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });

  if (error) redirect("/login?error=credentials");

  revalidatePath("/", "layout");
  redirect("/");
}

export async function register(formData: FormData) {
  const email = formData.get("email");
  const password = formData.get("password");
  const name = formData.get("name");

  if (typeof email !== "string" || !email.trim() || typeof password !== "string" || !password || typeof name !== "string" || !name.trim()) {
    redirect("/register?error=fields");
  }

  if (password !== formData.get("repeat-password")) redirect("/register?error=password");

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
    options: { data: { name: name.trim() } },
  });

  if (error) {
    console.error("Supabase rechazó el registro", { code: error.code, status: error.status });

    switch (error.code) {
      case "weak_password":
        redirect("/register?error=weak-password");
      case "email_address_invalid":
        redirect("/register?error=invalid-email");
      case "over_email_send_rate_limit":
      case "over_request_rate_limit":
        redirect("/register?error=rate-limit");
      default:
        redirect("/register?error=signup");
    }
  }
  if (!data.session) redirect("/login?notice=confirm");

  revalidatePath("/", "layout");
  redirect("/");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/login");
}
