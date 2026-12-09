import Overlay from "@/components/Overlay";
import type { Metadata } from "next";
import Tour from "@/components/Tour";

export const metadata: Metadata = { title: "2 BHK | One Crest" };

export default function TwoBhk() {
  return <><Overlay isHome={false} tourKey="tour2bhk" /><Tour tourKey="tour2bhk" /></>;
}
