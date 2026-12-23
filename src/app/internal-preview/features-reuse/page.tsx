import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FeaturesForexLayout from "@/components/forex-skin/features/FeaturesForexLayout";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Features Hero reuse preview", robots: { index: false, follow: false } };
export default function FeaturesReusePreview() {
  if (process.env.MARKETING_INTERNAL_PREVIEW !== "1") { notFound(); }
  return <FeaturesForexLayout locale="en" previewOriginalHero />;
}
