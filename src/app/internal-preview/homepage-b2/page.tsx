import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HomePreviewLayout from "@/components/marketing-preview/HomePreviewLayout";
import B2FloatingControls from "@/components/marketing-preview/B2FloatingControls";
import "../[variant]/preview.css";
import "../c/showcase.css";
import "../d/showcase.css";
import "../d2/showcase.css";
import "../homepage/showcase.css";
import "../placement.css";
import "../payment-scene.css";
import "./showcase.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Homepage B2 preview", robots: { index: false, follow: false } };
export default function PreviewB2() {
  if (process.env.MARKETING_INTERNAL_PREVIEW !== "1") { notFound(); }
  return <><B2FloatingControls /><HomePreviewLayout locale="en" placement="b2" /></>;
}
