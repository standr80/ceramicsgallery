import { cache } from "react";
import { cookies } from "next/headers";
import { unstable_cache } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { isAdmin } from "@/lib/is-admin";
import { getCurrentPotter } from "@/lib/get-potter";

export const PREVIEW_COOKIE = "cg_preview";
export const SETTINGS_TAG = "site-settings";

type SiteSettings = { prelaunch: boolean; preview_code: string };

/** The site-wide settings row, cached until the admin toggle revalidates it. */
export const getSiteSettings = unstable_cache(
  async (): Promise<SiteSettings> => {
    const { data } = await createAdminClient().from("site_settings").select("prelaunch, preview_code").eq("id", 1).maybeSingle();
    return data ?? { prelaunch: false, preview_code: "" };
  },
  ["site-settings"],
  { tags: [SETTINGS_TAG], revalidate: 60 },
);

/** True when this browser opened the secret preview link. */
async function hasPreviewCookie(code: string) {
  return !!code && cookies().get(PREVIEW_COOKIE)?.value === code;
}

/**
 * How this request sees the site.
 * - `locked`: pre-launch and this visitor gets the coming-soon page.
 * - `preview`: pre-launch, but this visitor (preview link or admin) sees everything.
 * Selling is off for everyone while `prelaunch` is true.
 */
export const getLaunchState = cache(async () => {
  const s = await getSiteSettings();
  if (!s.prelaunch) return { prelaunch: false, locked: false, preview: false };
  const preview = (await hasPreviewCookie(s.preview_code)) || (await isAdmin());
  return { prelaunch: true, locked: !preview, preview };
});

/** Whether this visitor may see a page owned by `potterId` (owners always see their own). */
export async function canSeePotterContent(potterId: string) {
  const state = await getLaunchState();
  if (!state.locked) return true;
  const me = await getCurrentPotter();
  return me?.id === potterId;
}
