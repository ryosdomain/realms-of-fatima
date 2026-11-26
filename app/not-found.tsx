import Link from "next/link";
import { Suspense } from "react";
import Header from "@/components/Header";
import HeaderAuth from "@/components/HeaderAuth";
import AuthLink from "@/components/AuthLink";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Suspense fallback={null}>
        <Header
          force
          auth={
            <Suspense fallback={<AuthLink loggedIn={false} />}>
              <HeaderAuth />
            </Suspense>
          }
        />
      </Suspense>

      <main className="relative grid min-h-[calc(100vh-4.75rem)] place-items-center overflow-hidden bg-[#17352d] px-5 py-24 text-center text-[#f7f2e8]">
        <div className="paper-grain pointer-events-none absolute inset-0 opacity-[0.08]" />

        <div className="relative max-w-md">
          <p className="font-serif text-8xl tracking-[-0.04em] text-[#d2a55f] md:text-9xl">404</p>
          <h1 className="mt-4 font-serif text-3xl tracking-[-0.03em] md:text-4xl">
            This page seems to be missing
          </h1>
          <p className="mt-3 text-sm leading-7 text-white/60">
            The page you're looking for was moved, or never existed. Let's get you back to a story.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="rounded-full bg-[#d2a55f] px-7 py-3.5 text-sm font-bold text-[#1a1208] transition hover:bg-[#e0b872]"
            >
              Go home
            </Link>
            <Link
              href="/library"
              className="rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold transition hover:bg-white/10"
            >
              Browse the library
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}