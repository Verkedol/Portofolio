import React from "react";
import type { Metadata } from "next";
import { PanggungHubProvider } from "@/lib/panggunghubStore";

export const metadata: Metadata = {
  title: "PanggungHub Bandung — One-Stop Event Ecosystem | DivergixStudio",
  description:
    "Full-Stack Event Ecosystem Bandung Raya (Klien, Talent, EO/WO) dengan Booking Escrow 5%, Event Brief Tender Mini, dan Open Gig.",
};

export default function PanggungHubDemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PanggungHubProvider>{children}</PanggungHubProvider>;
}
