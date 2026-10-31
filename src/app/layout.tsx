import type { Metadata } from "next";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/700.css";
import "@fontsource/source-sans-3/300.css";
import "@fontsource/source-sans-3/400.css";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Overlay from "@/components/Overlay";
import Watermark from "@/components/Watermark";
import OrientationModal from "@/components/OrientationModal";

export const metadata: Metadata = {
  title: "One Crest | Satyam",
};

// Logo, watermark, and controls persist across every page; each page renders only what sits beneath them.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Navbar />
        <Watermark />
        <Overlay />
        <main>{children}</main>
        <OrientationModal />
      </body>
    </html>
  );
}
