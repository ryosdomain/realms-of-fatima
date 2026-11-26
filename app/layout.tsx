import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeaderAuth from "@/components/HeaderAuth";
import AuthLink from "@/components/AuthLink";
import { Suspense } from "react";
import ThemeProvider from "@/components/ThemeProvider";
import { getBrand } from "@/lib/brand-server";
import { readableOn } from "@/lib/brand";

const themeScript = `(function(){try{var t=localStorage.getItem("theme")||"system";var d=t==="dark"||(t==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.dataset.theme=d?"dark":"light"}catch(e){}})()`;
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Realms Of Fatima",
  description: "Created by RD",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {

  const { brand, accent } = await getBrand();
  const brandCss = `html:root{--brand-base:${brand};--accent-base:${accent};--brand-ink:${readableOn(brand)}}`;

  return (
    <html
     suppressHydrationWarning
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <style dangerouslySetInnerHTML={{ __html: brandCss }} />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <Suspense fallback={null}>
            <Header
              auth={
                <Suspense fallback={<AuthLink loggedIn={false} />}>
                  <HeaderAuth />
                </Suspense>
              }
            />
          </Suspense>
          {children}
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </ThemeProvider>
      </body>
    </html>
  );
}
