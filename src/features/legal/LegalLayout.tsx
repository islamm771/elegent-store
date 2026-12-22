import { MobileTabBar } from "@/features/shell/MobileTabBar";
import { SiteFooter } from "@/features/shell/SiteFooter";
import { SiteHeader } from "@/features/shell/SiteHeader";
import { authOptions } from "@/lib/auth";
import { legalPlaceholders } from "@/lib/legal";
import { getServerSession } from "next-auth";
import type { ReactNode } from "react";

export async function LegalLayout({ children }: { children: ReactNode }) {
  const session = await getServerSession(authOptions);
  const sample = process.env.NODE_ENV === "production" ? [] : legalPlaceholders();
  return (
    <>
      <SiteHeader user={session?.user ?? null} />
      <main id="top" className="bg-canvas pb-24 pt-16 lg:pb-0 lg:pt-25.5">
        {children}
      </main>
      <SiteFooter />
      <MobileTabBar />
    </>
  );
}
