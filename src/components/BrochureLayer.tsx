// The brochure flipbook (public/brochure/flipbook) over a blurred copy of its cover, above every page element except the
// overlay buttons (z-index 20). It is a layer, not a route, so
// opening it never navigates and the page stays fullscreen.
export default function BrochureLayer() {
  return (
    <>
      <div aria-hidden="true" style={{ position: "fixed", inset: 0, zIndex: 19, overflow: "hidden", background: "#211e1a" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brochure/cover.webp"
          alt=""
          style={{ position: "absolute", inset: "-4rem", width: "calc(100% + 8rem)", height: "calc(100% + 8rem)", objectFit: "cover", filter: "blur(3rem) saturate(1.15) brightness(0.92)" }}
        />
      </div>
      <iframe
        src="/brochure/flipbook/index.html?background=transparent"
        title="One Crest brochure"
        style={{ position: "fixed", inset: 0, zIndex: 19, width: "100%", height: "100%", border: 0, background: "transparent" }}
      />
    </>
  );
}
