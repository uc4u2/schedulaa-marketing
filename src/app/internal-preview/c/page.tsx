import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OptionC from "@/components/marketing-preview/OptionC";
import "@/styles/marketing-showcase/base.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Product showcase preview",
  robots: { index: false, follow: false },
};

export default function OptionCPage() {
  if (process.env.MARKETING_INTERNAL_PREVIEW !== "1") {
    notFound();
  }
  return <OptionC />;
}
