import type { Metadata } from 'next';
import Link from 'next/link';
import AssistantVisual from '@/components/marketing/showcase/AssistantVisual';
import '@/styles/marketing-showcase/base.css';
import '@/styles/marketing-showcase/muse.css';
import '@/styles/marketing-showcase/inset.css';
import '@/styles/marketing-showcase/home.css';
import '@/styles/marketing-showcase/placement.css';
import '@/styles/marketing-showcase/b2.css';
import './style.css';

export const metadata: Metadata = { title: 'AI Assistant for Your Business | Schedulaa', description: 'Connect your AI assistant to Schedulaa and manage supported website, service, product and team workflows.', alternates: { canonical: 'https://www.schedulaa.com/en/ai-assistant' } };

const scenarios = [
  ['Services', '“Add a 60-minute facial for $120.”', 'Prepare service details for your review.', 'service'],
  ['Products', '“Update the description for my new product.”', 'Keep your product information current.', 'product'],
  ['Your Website', '“Update the homepage introduction.”', 'Make changes in a draft before publishing.', 'website'],
  ['Your Team', '“Prepare next week’s team schedule.”', 'Work with supported employee and shift actions.', 'team'],
  ['Business Insights', '“Show me appointment activity this week.”', 'Find useful information without hunting through screens.', 'insights'],
];
function ScenarioIcon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    service: <><circle cx="12" cy="12" r="8"/><path d="M12 8v8M8 12h8"/></>,
    product: <><path d="m4 8 8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9"/></>,
    website: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/></>,
    team: <><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 4v2"/></>,
    insights: <><path d="M4 20h16M6 16v-4M12 16V7M18 16V4"/></>,
    connect: <><path d="M10 13a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1.5 1.5M14 11a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1.5-1.5"/></>,
    ask: <><path d="M4 5h16v11H9l-5 4zM8 9h8M8 12h5"/></>,
    review: <><path d="M12 3 5 6v6c0 4.5 3 7 7 9 4-2 7-4.5 7-9V6zM9 12l2 2 4-4"/></>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
export default function AiAssistantPage() {
  const entitlementReleased = process.env.MARKETING_AI_ENTITLEMENT_RELEASED === 'true';
  return <main className="ai-marketing"><section className="ai-marketing-hero"><div><span>YOUR BUSINESS. YOUR ASSISTANT.</span><h1>Your AI assistant, connected to your business.</h1><p>Connect a compatible AI assistant to Schedulaa. Update your website, add services and products, and manage your team simply by asking.</p><div className="ai-marketing-actions"><Link href="/en/pricing">Compare Plans</Link><a href="#how-it-works">See how it works</a></div></div><AssistantVisual /></section>
    <section className="ai-marketing-content"><div className="ai-marketing-heading"><p>ASK IN EVERYDAY LANGUAGE</p><h2>Make more room for the work you love.</h2><span>From a small update to preparing the next step, your assistant can help you move things forward.</span></div><div className="ai-marketing-grid">{scenarios.map(([label, request, detail, icon]) => <article key={label} className={`scenario-${icon}`}><div className="scenario-icon"><ScenarioIcon name={icon} /></div><p>{label}</p><h3>{request}</h3><span>{detail}</span></article>)}</div></section>
    <section id="how-it-works" className="ai-marketing-steps"><h2>You ask. AI prepares. You stay in control.</h2><div><article><div className="scenario-icon"><ScenarioIcon name="connect" /></div><b>01</b><h3>Connect</h3><p>Choose a compatible assistant and connect it to your Schedulaa business.</p></article><article><div className="scenario-icon"><ScenarioIcon name="ask" /></div><b>02</b><h3>Ask</h3><p>Describe what you want to do in everyday language.</p></article><article><div className="scenario-icon"><ScenarioIcon name="review" /></div><b>03</b><h3>Review</h3><p>Review and approve actions that need your attention before they happen.</p></article></div></section>
    <section className="ai-marketing-faq"><h2>Good to know.</h2><details><summary>How is AI Assistant integration available?</summary><p>{entitlementReleased ? 'AI Assistant integration is included with eligible Starter, Pro and Business subscriptions. ' : 'Availability depends on your subscription and account eligibility. '}A compatible external assistant may have its own requirements or fees.</p></details><details><summary>Does my assistant have access to everything?</summary><p>No. Connections use the permissions you authorize, and actions requiring approval remain under your control.</p></details><details><summary>Is this the same as AI Commerce Copilot?</summary><p>No. AI Commerce Copilot is a separate Schedulaa product for commerce workflows.</p></details><Link href="/en/pricing">Explore plans →</Link></section>
  </main>;
}
