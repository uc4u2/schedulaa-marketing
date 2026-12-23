import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OptionD from "@/components/marketing-preview/OptionD";
import "@/styles/marketing-showcase/base.css";
import "@/styles/marketing-showcase/muse.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Product showcase preview",
  robots: { index: false, follow: false },
};

export default function OptionDPage() {
  if (process.env.MARKETING_INTERNAL_PREVIEW !== "1") {
    notFound();
  }
  return <OptionD />;
}
