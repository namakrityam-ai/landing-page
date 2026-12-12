import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ScrollProgressBar } from "@/components/common/ScrollProgressBar";

export const PageLayout = ({ children }: { children: ReactNode }) => (
  <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-white text-zinc-950">
    <ScrollProgressBar />
    <Navbar />
    <main className="flex-1">{children}</main>
    <Footer />
  </div>
);
