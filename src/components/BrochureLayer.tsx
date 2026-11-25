// The brochure flipbook (public/brochure/flipbook) above every page element except the overlay buttons (z-index 20).
// It is a layer, not a route, so opening it never navigates and the page stays fullscreen.
// The flipbook reads the PDF itself and paints its cover around the book; the dark fill only shows until that first page is drawn.
export default function BrochureLayer() {
  return (
    <iframe
      src="brochure/flipbook/index.html"
      title="One Crest brochure"
      style={{ position: "fixed", inset: 0, zIndex: 19, width: "100%", height: "100%", border: 0, background: "#211e1a" }}
    />
  );
}
