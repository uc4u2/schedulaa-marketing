import BusinessFinanceLandingPage from '@/components/business-finance/BusinessFinanceLandingPage';
import { getBusinessFinanceMeta } from '@/components/business-finance/localeCopy';
import { defaultMetadata } from '@/utils/generateMetaData';
import { getServerLocale } from '@/utils/serverLocale';
import { Metadata } from 'next';
import WorkflowVisual from '@/components/marketing/showcase/WorkflowVisual';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  const localized = getBusinessFinanceMeta(locale);
  return {
    ...defaultMetadata,
    title: localized.title,
    description: localized.description,
  };
}

export default async function BusinessFinancePage() {
  const locale = await getServerLocale();
  return <BusinessFinanceLandingPage locale={locale}>{locale === 'en' && <section className="main-container pb-20" aria-label="Estimate and payment illustration"><div className="mx-auto max-w-3xl"><WorkflowVisual scene="payments" /></div></section>}</BusinessFinanceLandingPage>;
}
