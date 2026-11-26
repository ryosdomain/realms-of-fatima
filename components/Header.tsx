"use client";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import Logo from "@/components/Logo";
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  BookCopy,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  Eye,
  FilePenLine,
  FileText,
  Image,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  Menu,
  MoreHorizontal,
  PencilLine,
  Plus,
  Save,
  Search,
  Settings,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

const Header = ({
  auth,
  force = false,
}: {
  auth: React.ReactNode;
  force?: boolean;
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const path = usePathname() ?? "";

  // the header shows ONLY on these pages (the 404 page forces it on)
  const showHeaderOn = ["/", "/library", "/about"];

  const show = force || showHeaderOn.includes(path);

  if (!show) {
    return null;
  }

  return (
    <header className="border-b border-[#18382f]/25 px-5 md:px-10">
      <div className="mx-auto flex h-19 max-w-345 items-center justify-between">
        <Logo />
        <div className="flex gap-5">

        <nav className="hidden items-center gap-9 text-[13px] font-semibold md:flex">
          <Link href="/" className="transition hover:text-accent">
            Home
          </Link>
          <Link href="/library" className="transition hover:text-accent">
            Library
          </Link>
          <Link href="/about" className="transition hover:text-accent">
            About
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          {/* temporarily commented theme toggeler */}

          {/* <ThemeToggle/> */}

          {/* Login / DashBoard Button  */}
          <div className="hidden md:block">{auth}</div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="grid size-10 place-items-center md:hidden"
            aria-label="Menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        </div>
      </div>
      {mobileOpen && (
        <div className="space-y-1 border-t border-[#18382f]/10 py-3 md:hidden">
          <Link
            onClick={() => setMobileOpen(!mobileOpen)}
            className="block w-full rounded-lg px-3 py-3 text-left text-sm font-semibold hover:bg-white/60"
            href={"/"}
          >
            Home
          </Link>
          <Link
            onClick={() => setMobileOpen(!mobileOpen)}
            className="block w-full rounded-lg px-3 py-3 text-left text-sm font-semibold hover:bg-white/60"
            href={"/library"}
          >
            Library
          </Link>
          <Link
            onClick={() => setMobileOpen(!mobileOpen)}
            className="block w-full rounded-lg px-3 py-3 text-left text-sm font-semibold hover:bg-white/60"
            href={"/about"}
          >
            About
          </Link>
          {auth}
        </div>
      )}
    </header>
  );
};

export default Header;
