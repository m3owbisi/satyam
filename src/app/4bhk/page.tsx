import Overlay from "@/components/Overlay";
import type { Metadata } from "next";
import Tour from "@/components/Tour";

export const metadata: Metadata = { title: "4 BHK | One Crest" };

export default function FourBhk() {
  return <><Overlay isHome={false} /><Tour tourKey="tour4bhk" /></>;
}
