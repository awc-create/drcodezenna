import '@/styles/Global.scss';
import { Playfair_Display } from "next/font/google";
import type { Metadata } from "next";
import ClientLayout from "@/components/layout/ClientLayout";
import { Toaster } from 'sonner'; // ✅ Add this
import '@uploadthing/react/styles.css';
import { SITE_URL } from "@/lib/siteUrl";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});


export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Dr. Code | Odera Ezenna",
    template: "%s | Dr. Code",
  },
  description:
    "Dr. Odera Ezenna (Dr. Code): writer, educator and academic. Biography, teaching, and the Dr Codes Times blog.",
  openGraph: {
    type: "website",
    siteName: "Dr. Code",
    url: "/",
    images: ["/assets/drcode-logo.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={playfair.className}>
        <ClientLayout>{children}</ClientLayout>
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
