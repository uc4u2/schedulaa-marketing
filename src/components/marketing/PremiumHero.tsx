import ProductShowcase from '@/components/marketing/showcase/ProductShowcase';
import ShowcaseFloatingControls from '@/components/marketing/showcase/ShowcaseFloatingControls';
import TrackedLink from '@/components/shared/TrackedLink';
import { buildAppUrl, marketingReturnTo } from '@/utils/appLinks';
import type { AppLocale } from '@/utils/locale';

export default function PremiumHero({ locale = 'en' }: { locale?: AppLocale }) {
  const returnTo = marketingReturnTo(locale, '/');
  const demo = process.env.NEXT_PUBLIC_BOOK_DEMO_URL || 'https://app.schedulaa.com/sale/meet/uzmTuuGPNNepce0r2vcx8WB4w3sJ2LA32Aqh7XIw9F8';
  return <><ShowcaseFloatingControls /><div className="placement-unified b2-unified premium-unified">
    <div className="placement-hero"><h1>Bring your business online.<br/><span className="b2-gradient-text">Run it with AI.</span></h1>
      <p>Build your website, take bookings, sell products, get paid and manage your team — all in one place.</p>
      <div className="placement-hero-actions">
        <TrackedLink href={buildAppUrl('/register', { returnTo })} className="btn btn-secondary-v2 btn-md" eventName="Lead" eventParams={{ content_name: 'Homepage Start Free', page_path: '/' }} analyticsCta={{ name: 'start_free', pagePath: '/', placement: 'hero' }}>Start Free</TrackedLink>
        <TrackedLink href={demo} className="btn btn-white btn-md" eventName="Lead" eventParams={{ content_name: 'Homepage Book Demo', page_path: '/' }} analyticsCta={{ name: 'book_demo', pagePath: '/', placement: 'hero' }}>Book a Demo</TrackedLink>
      </div>
    </div><ProductShowcase compact />
  </div></>;
}
