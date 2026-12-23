import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OptionD2 from "@/components/marketing-preview/OptionD2";
import "../c/showcase.css";
import "../d/showcase.css";
import "./showcase.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Product showcase refinement preview",
  robots: { index: false, follow: false },
};

export default function OptionD2Page() {
  if (process.env.MARKETING_INTERNAL_PREVIEW !== "1") {
    notFound();
  }
  return <OptionD2 />;
}
