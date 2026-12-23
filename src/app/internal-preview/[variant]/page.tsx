import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductVisuals from "@/components/marketing-preview/ProductVisuals";
import Hero from "@/vendor-forex/src/components/home/Hero";
import "./preview.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Internal design preview",
  robots: { index: false, follow: false },
};

export default async function PreviewPage({
  params,
}: {
  params: Promise<{ variant: string }>;
}) {
  if (process.env.MARKETING_INTERNAL_PREVIEW !== "1") {
    notFound();
  }
  const { variant } = await params;
  if (variant === "hero") {
    return (
      <>
        <Hero locale="en" previewCopy />
        <section id="ai-preview" className="pv-preview-note">
          AI demonstration preview will be added after the visual direction is
          selected.
        </section>
      </>
    );
  }
  if (variant !== "a" && variant !== "b") {
    notFound();
  }
  return <ProductVisuals variant={variant} />;
}
