"use client";

import { useState, ReactNode } from "react";

export default function SettingsTabs({
  profileSlot,
  themeSlot,
}: {
  profileSlot: ReactNode;
  themeSlot: ReactNode;
}) {
  const [active, setActive] = useState<"profile" | "theme">("profile");

  return (
    <>
      <div className="mt-2 flex">
        <button
          type="button"
          onClick={() => setActive("profile")}
          className={`w-1/2 border border-accent py-2 transition ${
            active === "profile"
              ? " bg-linear-to-b from-brand/90 to-brand text-white"
              : "bg-brand/90 text-white hover:bg-brand/80"
          }`}
        >
          Profile
        </button>
        <button
          type="button"
          onClick={() => setActive("theme")}
          className={`w-1/2 border border-accent py-2 transition ${
            active === "theme"
              ? " bg-linear-to-b from-brand/90 to-brand text-white"
              : "bg-brand/90 text-white hover:bg-brand/80"
          }`}
        >
          Theme
        </button>
      </div>

      <div className="flex w-full items-center justify-center">
        <div className="mt-8 w-full max-w-lg">
          {active === "profile" ? profileSlot : themeSlot}
        </div>
      </div>
    </>
  );
}