import Overlay from "@/components/Overlay";
import type { Metadata } from "next";
import Tour from "@/components/Tour";

export const metadata: Metadata = { title: "Living Room | One Crest" };

export default function LivingRoom() {
  return <><Overlay isHome={false} tourKey="tour" /><Tour /></>;
}
