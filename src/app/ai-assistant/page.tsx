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
  ['Services', '“Add a 60-minute facial for $120.”', 'Prepare service details for your review.'],
  ['Products', '“Update the description for my new product.”', 'Keep your product information current.'],
  ['Your website', '“Update the homepage introduction.”', 'Make changes in a draft before publishing.'],
  ['Your team', '“Prepare next week’s team schedule.”', 'Work with supported employee and shift actions.'],
  ['Business insights', '“Show me appointment activity this week.”', 'Find useful information without hunting through screens.'],
];
export default function AiAssistantPage() {
  return <main className="ai-marketing"><section className="ai-marketing-hero"><div><span>YOUR BUSINESS. YOUR ASSISTANT.</span><h1>Your AI assistant, connected to your business.</h1><p>Connect a compatible AI assistant to Schedulaa and manage supported website, service, product and team workflows simply by asking.</p><div className="ai-marketing-actions"><Link href="/en/pricing">Compare Plans</Link><a href="#how-it-works">See how it works</a></div></div><AssistantVisual /></section>
    <section className="ai-marketing-content"><div className="ai-marketing-heading"><p>ASK IN EVERYDAY LANGUAGE</p><h2>Make more room for the work you love.</h2><span>From a small update to preparing the next step, your assistant can help you move things forward.</span></div><div className="ai-marketing-grid">{scenarios.map(([label, request, detail]) => <article key={label}><p>{label}</p><h3>{request}</h3><span>{detail}</span></article>)}</div></section>
    <section id="how-it-works" className="ai-marketing-steps"><h2>You ask. AI prepares. You stay in control.</h2><div><article><b>01</b><h3>Connect</h3><p>Choose a compatible assistant and connect it to your Schedulaa business.</p></article><article><b>02</b><h3>Ask</h3><p>Describe what you want to do in everyday language.</p></article><article><b>03</b><h3>Review</h3><p>Review and approve actions that need your attention before they happen.</p></article></div></section>
    <section className="ai-marketing-faq"><h2>Good to know.</h2><details><summary>Which plans include AI Assistant integration?</summary><p>AI Assistant integration is included with eligible Starter, Pro and Business subscriptions. A compatible external assistant may have its own requirements or fees.</p></details><details><summary>Does my assistant have access to everything?</summary><p>No. Connections use the permissions you authorize, and actions requiring approval remain under your control.</p></details><details><summary>Is this the same as AI Commerce Copilot?</summary><p>No. AI Commerce Copilot is a separate Schedulaa product for commerce workflows.</p></details><Link href="/en/pricing">Explore plans →</Link></section>
  </main>;
}
