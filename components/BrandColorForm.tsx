"use client";

import { useActionState, useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import { saveBrand, type BrandState } from "@/app/admin/studio/settings/brand-actions";
import { DEFAULT_BRAND, readableOn } from "@/lib/brand";

const presets = [
  { name: "Forest & Terracotta", brand: "#183a31", accent: "#a45134" },
  { name: "Ink & Coral", brand: "#1f2a44", accent: "#d9644a" },
  { name: "Plum & Gold", brand: "#4a2545", accent: "#c8923a" },
  { name: "Ocean & Sand", brand: "#0f4c5c", accent: "#d08c4a" },
  { name: "Charcoal & Rose", brand: "#262626", accent: "#c2456b" },
];

export default function BrandColorForm({ brand: savedBrand, accent: savedAccent }: { brand: string; accent: string }) {
  const [brand, setBrand] = useState(savedBrand);
  const [accent, setAccent] = useState(savedAccent);
  const [state, action, pending] = useActionState<BrandState, FormData>(saveBrand, {});

  // live preview: put the colors on the page while she picks
  useEffect(() => {
    const root = document.documentElement.style;
    root.setProperty("--brand-base", brand);
    root.setProperty("--accent-base", accent);
    root.setProperty("--brand-ink", readableOn(brand));
  }, [brand, accent]);

  // leaving the page without saving: drop the preview, the saved colors come back
  useEffect(() => {
    return () => {
      const root = document.documentElement.style;
      root.removeProperty("--brand-base");
      root.removeProperty("--accent-base");
      root.removeProperty("--brand-ink");
    };
  }, []);

  const changed = brand.toLowerCase() !== savedBrand.toLowerCase() || accent.toLowerCase() !== savedAccent.toLowerCase();

  const picker = (label: string, hint: string, value: string, set: (v: string) => void) => (
    <label className="flex items-center gap-4 rounded-xl border border-line bg-card p-3">
      <span className="relative size-12 shrink-0 overflow-hidden rounded-lg border border-black/10" style={{ backgroundColor: value }}>
        <input
          type="color"
          value={value}
          onChange={(e) => set(e.target.value)}
          className="absolute inset-0 size-full cursor-pointer opacity-0"
          aria-label={`${label} color`}
        />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-ink">{label}</span>
        <span className="block text-xs text-muted">{hint}</span>
      </span>
      <span className="ml-auto font-mono text-xs uppercase text-muted">{value}</span>
    </label>
  );

  return (
    <section className="rounded-2xl border border-line bg-card p-5">
      <h3 className="font-serif text-lg text-ink">Brand colors</h3>
      <p className="mt-1 text-xs text-muted">Pick the two colors your site is built around.</p>

      {/* presets */}
      <div className="mt-4 flex flex-wrap gap-2">
        {presets.map((p) => {
          const active = p.brand.toLowerCase() === brand.toLowerCase() && p.accent.toLowerCase() === accent.toLowerCase();
          return (
            <button
              key={p.name}
              type="button"
              onClick={() => {
                setBrand(p.brand);
                setAccent(p.accent);
              }}
              aria-pressed={active}
              title={p.name}
              className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                active ? "border-ink text-ink" : "border-line text-muted hover:text-ink"
              }`}
            >
              <span className="flex">
                <span className="size-4 rounded-full border border-black/10" style={{ backgroundColor: p.brand }} />
                <span className="-ml-1.5 size-4 rounded-full border border-black/10" style={{ backgroundColor: p.accent }} />
              </span>
              {p.name}
            </button>
          );
        })}
      </div>

      <form action={action} className="mt-5 space-y-3">
        <input type="hidden" name="brand" value={brand} />
        <input type="hidden" name="accent" value={accent} />

        {picker("Main color", "Buttons and active items (your green)", brand, setBrand)}
        {picker("Accent color", "Small labels and highlights (your orange)", accent, setAccent)}

        {/* live preview, built from the real color names */}
        <div className="rounded-xl border border-line bg-page p-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent">Preview</p>
          <p className="mt-2 font-serif text-xl text-ink">A story worth reading</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-brand px-5 py-2 text-xs font-semibold text-brand-ink">Start reading</span>
            <span className="rounded-full border border-accent px-3 py-1 text-[11px] font-bold text-accent">Featured</span>
          </div>
        </div>

        {state.error && (
          <p role="alert" className="rounded-xl border border-[#a45134]/30 bg-[#fff5f1] px-3 py-2 text-xs text-[#a45134]">
            {state.error}
          </p>
        )}
        {state.ok && !changed && (
          <p role="status" className="rounded-xl border border-[#2c6a4a]/30 bg-[#e5f0e9] px-3 py-2 text-xs text-[#2c6a4a]">
            {state.ok}
          </p>
        )}

        <div className="flex items-center gap-3">
          <button
            disabled={pending || !changed}
            className="h-11 rounded-xl bg-brand px-5 text-sm font-semibold text-brand-ink transition disabled:opacity-40"
          >
            {pending ? "Saving…" : "Save colors"}
          </button>
          <button
            type="button"
            onClick={() => {
              setBrand(DEFAULT_BRAND.brand);
              setAccent(DEFAULT_BRAND.accent);
            }}
            className="flex h-11 items-center gap-2 rounded-xl border border-line px-4 text-sm font-semibold text-muted transition hover:text-ink"
          >
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </form>
    </section>
  );
}