import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HomePreviewLayout from "@/components/marketing-preview/HomePreviewLayout";
import B2FloatingControls from "@/components/marketing/showcase/ShowcaseFloatingControls";
import "../[variant]/preview.css";
import "@/styles/marketing-showcase/base.css";
import "@/styles/marketing-showcase/muse.css";
import "@/styles/marketing-showcase/inset.css";
import "@/styles/marketing-showcase/home.css";
import "@/styles/marketing-showcase/placement.css";
import "@/styles/marketing-showcase/payment.css";
import "@/styles/marketing-showcase/b2.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Homepage B2 preview", robots: { index: false, follow: false } };
export default function PreviewB2() {
  if (process.env.MARKETING_INTERNAL_PREVIEW !== "1") { notFound(); }
  return <><B2FloatingControls /><HomePreviewLayout locale="en" placement="b2" /></>;
}
