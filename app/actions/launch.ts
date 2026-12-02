"use server";

import { createAdminClient } from "@/lib/supabase/admin";

/** "Tell me when you open": stores a visitor's email for the launch announcement. */
export async function joinLaunchList(_prev: { ok?: boolean; error?: string } | null, fd: FormData) {
  if (fd.get("website")) return { ok: true }; // honeypot: bots fill every field
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return { error: "Please enter a valid email address." };
  }
  const { error } = await createAdminClient().from("launch_signups").insert({ email });
  if (error && error.code !== "23505") return { error: "Something went wrong. Please try again." };
  return { ok: true };
}
