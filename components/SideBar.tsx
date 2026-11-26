"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookCopy, Eye, FileText, LayoutDashboard, LogOut, Settings, type LucideIcon } from "lucide-react";
import { logout } from "../app/admin/actions";
import Logo from "@/components/Logo";

const items = [
  ["Overview", LayoutDashboard, "/admin"],
  ["Books", BookCopy, "/admin/studio/books"],
  ["Chapters", FileText, "/admin/studio/chapters"],
] as const;

const base = "relative flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition";
const idle = "text-white/60 hover:bg-white/7 hover:text-white";
const on = "bg-white/12 font-semibold text-white";

// "/admin" is only active on exactly "/admin" (every other admin page starts with it).
// Every other link is also active on pages inside it, like /admin/studio/books/123.
const isActive = (pathname: string, href: string) =>
  href === "/admin" ? pathname === href : pathname === href || pathname.startsWith(href + "/");

type NavProps = { href: string; icon: LucideIcon; label: string };

function LinkView({ href, icon: Icon, label, active }: NavProps & { active: boolean }) {
  return (
    <Link href={href} aria-current={active ? "page" : undefined} className={`${base} ${active ? on : idle}`}>
      {active && <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-white" />}
      <Icon size={18} /> {label}
    </Link>
  );
}

function ActiveLink(props: NavProps) {
  const pathname = usePathname();
  return <LinkView {...props} active={isActive(pathname, props.href)} />;
}

// Suspense: the address is only known once the page is actually requested
function NavItem(props: NavProps) {
  return (
    <Suspense fallback={<LinkView {...props} active={false} />}>
      <ActiveLink {...props} />
    </Suspense>
  );
}

const bottomLink =
  "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm text-white/55 transition hover:bg-white/7 hover:text-white";

// used by the desktop sidebar AND the mobile drawer
export function SidebarBody() {
  return (
    <>
      <div className="px-3">
        <Logo light />
      </div>

      <nav className="mt-10 space-y-1">
        {items.map(([label, icon, href]) => (
          <NavItem key={label} label={label} icon={icon} href={href} />
        ))}
      </nav>

      <div className="mt-auto space-y-1 border-t border-white/10 pt-4">
        <NavItem label="Settings" icon={Settings} href="/admin/studio/settings" />
        <Link href="/" target="_blank" className={bottomLink}>
          <Eye size={18} /> View website
        </Link>
        <form action={logout}>
          <button type="submit" className={bottomLink}>
            <LogOut size={18} /> Sign out
          </button>
        </form>
      </div>
    </>
  );
}

const SideBar = () => (
  <aside className="hidden w-63 shrink-0 flex-col bg-brand px-4 py-6 text-white lg:flex">
    <div className="sticky top-6 flex h-[calc(100vh-3rem)] flex-col">

    <SidebarBody />
    </div>
  </aside>
);

export default SideBar;