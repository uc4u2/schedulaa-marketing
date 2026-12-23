import { Metadata } from 'next';

import { getPricingSource } from '@/legacy-content/pricing/getPricingSource';
import PricingForexLayout from '@/components/forex-skin/pricing/PricingForexLayout';
import { defaultMetadata } from '@/utils/generateMetaData';
import { getServerLocale } from '@/utils/serverLocale';
import Link from 'next/link';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  const pricingSource = getPricingSource(locale);
  return {
    ...defaultMetadata,
    title: pricingSource.meta?.title || 'Pricing | Schedulaa',
    description: pricingSource.meta?.description,
  };
}

export default async function PricingPage() {
  const locale = await getServerLocale();
  const assistantPlansReleased = process.env.MARKETING_AI_ENTITLEMENT_RELEASED === 'true';
  return <PricingForexLayout locale={locale}>{locale === 'en' && <section className="main-container py-16 text-center"><h2 className="text-3xl font-semibold text-secondary">Two ways to work with AI</h2><div className="mx-auto mt-8 grid max-w-4xl gap-5 md:grid-cols-2"><article className="rounded-2xl border border-slate-200 bg-white p-7"><h3 className="text-xl font-semibold">AI Assistant integration</h3><p className="mt-3 leading-7 text-secondary/75">Connect a compatible external assistant to help with business tasks. {assistantPlansReleased ? 'Included with eligible Starter and higher plans.' : 'Availability depends on your subscription and account eligibility.'}</p><Link className="mt-4 inline-block font-semibold text-blue-700" href="/en/ai-assistant">Explore AI Assistant →</Link></article><article className="rounded-2xl border border-slate-200 bg-white p-7"><h3 className="text-xl font-semibold">AI Commerce Copilot</h3><p className="mt-3 leading-7 text-secondary/75">A separate product for commerce workflows, with its own availability and usage terms.</p><Link className="mt-4 inline-block font-semibold text-blue-700" href="/en/commerce">Explore commerce →</Link></article></div></section>}</PricingForexLayout>;
}
