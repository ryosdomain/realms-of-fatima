"use server";

import { updateTag } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isHex } from "@/lib/brand";

export type BrandState = { ok?: string; error?: string };

export async function saveBrand(_prev: BrandState, formData: FormData): Promise<BrandState> {
  const brand = String(formData.get("brand") ?? "");
  const accent = String(formData.get("accent") ?? "");
  if (!isHex(brand) || !isHex(accent)) return { error: "Please pick two valid colors." };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .update({ brand_color: brand.toLowerCase(), accent_color: accent.toLowerCase() })
    .eq("id", 1)
    .select("id");

  if (error) return { error: error.message };
  // the database rules skip rows that aren't yours, so check that something was saved
  if (!data?.length) return { error: "Could not save: this account isn't allowed to change the colors." };

  updateTag("site-settings"); // clears the cached colors so the whole site updates right away
  return { ok: "Colors saved. The whole site now uses them." };
}