'use client';

import Link from 'next/link';
import Script from 'next/script';

import { getCommerceCopy } from '@/components/commerce/localeCopy';
import { MetricCard, MiniLinkCard, PillarCard } from '@/components/marketing/sections/EnterpriseCards';
import SectionHeading from '@/components/marketing/sections/SectionHeading';
import PageShell from '@/components/shared/layout/PageShell';
import AnimatedSection from '@/components/shared/motion/AnimatedSection';
import StaggerGrid from '@/components/shared/motion/StaggerGrid';
import { AppLocale, withLocalePath } from '@/utils/locale';
import CommerceVisual from '@/components/marketing/CommerceVisual';
import '@/components/marketing/commerce-visual.css';
import { buildAppUrl, marketingReturnTo } from '@/utils/appLinks';
import TrackedLink from '@/components/shared/TrackedLink';

type CommercePlatformPageProps = {
  locale: AppLocale;
};

export default function CommercePlatformPage({ locale }: CommercePlatformPageProps) {
  const copy = getCommerceCopy(locale);
  const baseUrl = `https://www.schedulaa.com/${locale}`;
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: copy.hero.badge, item: `${baseUrl}/commerce` },
    ],
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: copy.faq.cards.map((item) => ({
      '@type': 'Question',
      name: item.title,
      acceptedAnswer: { '@type': 'Answer', text: item.description },
    })),
  };
  return (
    <PageShell>
      <Script id="commerce-breadcrumb-jsonld" type="application/ld+json">
        {JSON.stringify(breadcrumbSchema)}
      </Script>
      <Script id="commerce-faq-jsonld" type="application/ld+json">
        {JSON.stringify(faqSchema)}
      </Script>
      <AnimatedSection>
        <section className="premium-card rounded-[24px] p-8 dark:border-stroke-7 dark:bg-background-8 md:p-12" style={locale === 'en' ? { background: 'radial-gradient(circle at 80% 10%, #fbe5d6 0, transparent 45%), linear-gradient(125deg, #fffdf7, #fff5e9)' } : undefined}>
          <div className={locale === 'en' ? 'grid items-center gap-8 lg:grid-cols-2' : ''}><div>
          <p className="badge badge-yellow-v2">{copy.hero.badge}</p>
          <h1 className={locale === 'en' ? 'mt-5 max-w-[860px] text-[clamp(2.7rem,4vw,3.6rem)] leading-[1.1]' : 'mt-5 max-w-[860px]'}>
            {locale === 'en' ? <>Sell products.<br/>Grow your business.</> : copy.hero.title}
          </h1>
          <p className="mt-4 max-w-[920px] text-tagline-1 text-secondary/70 dark:text-accent/70">
            {locale === 'en' ? 'Sell physical and digital products alongside your services. Manage inventory, orders and shipping from one connected platform.' : copy.hero.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {locale === 'en' ? <TrackedLink href={buildAppUrl('/register', { returnTo: marketingReturnTo(locale, '/commerce') })} className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-[#cbfa68] px-7 font-semibold text-[#14243a] transition hover:bg-[#bceb58]" eventName="Lead" eventParams={{ content_name: 'Commerce Start Free', page_path: '/commerce' }} analyticsCta={{ name: 'start_free', pagePath: '/commerce', placement: 'hero' }}>Start Free</TrackedLink> : <Link
              href={withLocalePath('/pricing', locale)}
              className="btn btn-primary btn-md min-w-[160px] justify-center px-6 hover:btn-secondary dark:hover:btn-accent"
            >
              {copy.hero.pricing}
            </Link>}
            <Link
              href={withLocalePath('/demo', locale)}
              className={locale === 'en' ? 'inline-flex min-h-[52px] items-center justify-center rounded-full border border-slate-300 bg-white px-7 font-semibold text-[#14243a] transition hover:bg-slate-50' : 'btn btn-primary-v2 btn-md min-w-[170px] justify-center px-6 dark:btn-transparent'}
            >
              {locale === 'en' ? 'Book a Demo' : copy.hero.demo}
            </Link>
          </div>
          </div>{locale === 'en' && <CommerceVisual />}</div>
        </section>
      </AnimatedSection>

      <AnimatedSection>
        <section>
          <SectionHeading
            eyebrow={copy.overview.eyebrow}
            title={copy.overview.title}
            description={copy.overview.description}
          />
          <StaggerGrid className="mt-6 grid gap-4 md:grid-cols-3">
            {copy.overview.metrics.map((item) => (
              <div key={item.label} data-stagger-item>
                <MetricCard {...item} />
              </div>
            ))}
          </StaggerGrid>
        </section>
      </AnimatedSection>

      <AnimatedSection>
        <section>
          <SectionHeading
            eyebrow={copy.workflows.eyebrow}
            title={copy.workflows.title}
            description={copy.workflows.description}
          />
          <StaggerGrid className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {copy.workflows.cards.map((item) => (
              <div key={item.title} data-stagger-item>
                <PillarCard
                  title={item.title}
                  description={item.description}
                  href={withLocalePath(item.href, locale)}
                  cta={item.cta}
                />
              </div>
            ))}
          </StaggerGrid>
        </section>
      </AnimatedSection>

      <AnimatedSection>
        <section>
          <SectionHeading
            eyebrow={copy.controls.eyebrow}
            title={copy.controls.title}
            description={copy.controls.description}
          />
          <StaggerGrid className="mt-6 grid gap-4 md:grid-cols-2">
            {copy.controls.cards.map((item) => (
              <article
                key={item.title}
                data-stagger-item
                className="premium-card rounded-[20px] p-6 dark:border-stroke-7 dark:bg-background-8"
              >
                <h3 className="premium-heading text-[1.26rem] leading-[1.2] font-semibold">{item.title}</h3>
                <p className="mt-3 text-tagline-1 text-secondary/72 dark:text-accent/72">{item.body}</p>
                <ul className="mt-4 space-y-2">
                  {item.points.map((point) => (
                    <li key={point} className="text-tagline-2 text-secondary/72 dark:text-accent/72">
                      • {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </StaggerGrid>
        </section>
      </AnimatedSection>

      <AnimatedSection>
        <section>
          <SectionHeading
            eyebrow={copy.connected.eyebrow}
            title={copy.connected.title}
            description={copy.connected.description}
          />
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {copy.connected.cards.map((item) => (
              <MiniLinkCard
                key={item.title}
                title={item.title}
                description={item.description}
                href={withLocalePath(item.href, locale)}
              />
            ))}
            <MiniLinkCard
              title="Invoices + payment links"
              description="Connect product sales, follow-up billing, and manual or hosted payment collection in one operational flow."
              href={withLocalePath('/business-finance/invoices', locale)}
            />
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection>
        <section>
          <SectionHeading
            eyebrow={copy.faq.eyebrow}
            title={copy.faq.title}
            description={copy.faq.description}
          />
          <StaggerGrid className="mt-6 grid gap-4 md:grid-cols-2">
            {copy.faq.cards.map((item) => (
              <article
                key={item.title}
                data-stagger-item
                className="premium-card rounded-[20px] p-6 dark:border-stroke-7 dark:bg-background-8"
              >
                <h3 className="premium-heading text-[1.18rem] font-semibold">{item.title}</h3>
                <p className="mt-3 text-tagline-1 text-secondary/72 dark:text-accent/72">{item.description}</p>
              </article>
            ))}
          </StaggerGrid>
        </section>
      </AnimatedSection>

      <AnimatedSection>
        <section className="premium-card rounded-[24px] p-8 dark:border-stroke-7 dark:bg-background-8 md:p-10">
          <SectionHeading
            eyebrow={copy.cta.eyebrow}
            title={copy.cta.title}
            description={copy.cta.description}
            className="max-w-none"
          />
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={withLocalePath('/demo', locale)}
              className="btn btn-primary btn-md min-w-[190px] justify-center px-6 hover:btn-secondary dark:hover:btn-accent"
            >
              {copy.cta.talk}
            </Link>
            <Link
              href={withLocalePath('/pricing', locale)}
              className="btn btn-primary-v2 btn-md min-w-[150px] justify-center px-6 dark:btn-transparent"
            >
              {copy.cta.pricing}
            </Link>
          </div>
        </section>
      </AnimatedSection>
    </PageShell>
  );
}
