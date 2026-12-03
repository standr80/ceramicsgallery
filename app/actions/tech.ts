"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { ADMIN_BCC, emailLayout, escapeHtml, sendEmail, siteUrl } from "@/lib/email";
import { TECH_SERVICES, isTechService } from "@/lib/tech-services";

/** Potter's Tech enquiry: saved for the admin page, then emailed to the admin. */
export async function sendTechEnquiry(_prev: { ok?: boolean; error?: string } | null, fd: FormData): Promise<{ ok?: boolean; error?: string }> {
  if (fd.get("fax")) return { ok: true }; // honeypot: bots fill every field
  const text = (k: string, max: number) => String(fd.get(k) ?? "").trim().slice(0, max);
  const service = fd.get("service");
  const name = text("name", 120);
  const email = text("email", 254);
  const phone = text("phone", 40);
  const currentSite = text("current_site", 300);
  const message = text("message", 4000);

  if (!isTechService(service)) return { error: "Please choose what you're interested in." };
  if (!name) return { error: "Please enter your name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Please enter a valid email address." };
  if (phone.replace(/\D/g, "").length < 7) return { error: "Please enter a phone number we can call you on." };

  const { error } = await createAdminClient()
    .from("tech_enquiries")
    .insert({ service, name, email, phone, current_site: currentSite || null, message: message || null });
  if (error) {
    console.error("[tech] could not save enquiry", error);
    return { error: "Something went wrong. Please try again." };
  }

  // The enquiry is already saved, so a failed email must not look like a failed enquiry.
  try {
    await sendEmail({
      to: ADMIN_BCC,
      replyTo: email,
      subject: `Tech enquiry: ${TECH_SERVICES[service]} (${name})`,
      html: emailLayout(`
        <p><strong>${escapeHtml(name)}</strong> would like a call about: <strong>${escapeHtml(TECH_SERVICES[service])}</strong></p>
        <p>Phone: ${escapeHtml(phone)}<br>Email: ${escapeHtml(email)}${currentSite ? `<br>Current website: ${escapeHtml(currentSite)}` : ""}</p>
        ${message ? `<p style="white-space:pre-wrap">${escapeHtml(message)}</p>` : ""}
        <p>Reply to this email to answer them, or see all enquiries at <a href="${siteUrl()}/admin">the admin page</a>.</p>`),
    });
  } catch (err) {
    console.error("[tech] could not email enquiry", err);
  }
  return { ok: true };
}
