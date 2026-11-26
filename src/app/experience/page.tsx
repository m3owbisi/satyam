import Overlay from "@/components/Overlay";
import type { Metadata } from "next";
import Units from "@/components/Units";
import CompanyCredit from "@/components/CompanyCredit";

export const metadata: Metadata = { title: "Choose your home | One Crest" };

export default function Experience() {
  return <><Overlay isHome={false} /><Units /><CompanyCredit /></>;
}
