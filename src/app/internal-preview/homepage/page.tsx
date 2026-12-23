import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HomePreviewLayout from "@/components/marketing-preview/HomePreviewLayout";
import "../[variant]/preview.css";
import "@/styles/marketing-showcase/base.css";
import "@/styles/marketing-showcase/muse.css";
import "@/styles/marketing-showcase/inset.css";
import "@/styles/marketing-showcase/home.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Homepage preview", robots: { index: false, follow: false } };

export default function HomepagePreview() {
  if (process.env.MARKETING_INTERNAL_PREVIEW !== "1") {
    notFound();
  }
  return <HomePreviewLayout locale="en" />;
}
