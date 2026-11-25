import type { Metadata } from "next";

export const metadata: Metadata = { title: "Brochure | One Crest" };

// The flipbook (public/brochure/flipbook) fills the screen; the shared overlay buttons sit above it.
export default function Brochure() {
  return (
    <iframe
      src="/brochure/flipbook/index.html?background=transparent"
      title="One Crest brochure"
      style={{ position: "fixed", inset: 0, zIndex: 5, width: "100%", height: "100%", border: 0, background: "#000" }}
    />
  );
}
