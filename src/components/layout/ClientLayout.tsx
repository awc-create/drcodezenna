"use client";

import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar/>
      {/* The navbar is not fixed, so pages need no top offset. */}
      <main>{children}</main>
      <Footer />
    </>
  );
}
