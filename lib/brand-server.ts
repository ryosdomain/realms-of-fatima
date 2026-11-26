import { createClient as createPublicClient } from "@supabase/supabase-js";
import { cacheLife, cacheTag } from "next/cache";
import { DEFAULT_BRAND, isHex } from "@/lib/brand";

export async function getBrand() {
  "use cache";
  cacheTag("site-settings");
  cacheLife("hours");

  // a plain client with no cookies: this data is public, so it can be cached for everyone
  // (use the same two environment variable names that lib/supabase/server.ts uses)
  const supabase = createPublicClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const { data } = await supabase
    .from("site_settings")
    .select("brand_color, accent_color")
    .eq("id", 1)
    .maybeSingle();

  return {
    brand: data && isHex(data.brand_color) ? data.brand_color : DEFAULT_BRAND.brand,
    accent: data && isHex(data.accent_color) ? data.accent_color : DEFAULT_BRAND.accent,
  };
}