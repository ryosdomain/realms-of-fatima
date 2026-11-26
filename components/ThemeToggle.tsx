"use client";

import { useEffect, useState } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

const options = [
  ["light", "Light", Sun],
  ["dark", "Dark", Moon],
  ["system", "System", Monitor],
] as const;

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // This only runs AFTER the buttons safely appear in the browser
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div role="group" aria-label="Theme" className="flex rounded-full border border-line bg-card p-0.5">
      {options.map(([value, label, Icon]) => {
        const active = mounted && theme === value;
        return (
          <button
            key={value}
            type="button"
            aria-pressed={active}
            aria-label={label}
            title={label}
            onClick={() => setTheme(value)}
            className={`grid size-8 place-items-center rounded-full transition ${
              active ? "bg-brand text-brand-ink" : "text-muted hover:text-ink"
            }`}
          >
            <Icon size={15} />
          </button>
        );
      })}
    </div>
  );
}

