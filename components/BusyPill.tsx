import { Loader2 } from "lucide-react";

export default function BusyPill({ active, label = "Working…" }: { active: boolean; label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-brand px-5 py-3 text-xs font-semibold text-brand-ink shadow-xl transition duration-200 ${
        active ? "translate-y-0 opacity-100 delay-150" : "translate-y-3 opacity-0"
      }`}
    >
      <Loader2 size={15} className="animate-spin" />
      {label}
    </div>
  );
}