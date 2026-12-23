import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Service Business Automation Checklist | Schedulaa',
  description: 'A practical checklist for choosing, testing and reviewing automations in a service business.',
};

const steps = [
  ['Map your repeat work', 'List recurring tasks, who owns them, how often they happen and what information each task needs. Start with a task that is frequent and easy to check.'],
  ['Choose the right trigger', 'Identify the event that should begin the workflow and confirm that the connected tools support it. Avoid assuming an action will happen without configuration.'],
  ['Check permissions and customer consent', 'Limit access to the people and integrations that need it. Review your communication permissions and applicable consent requirements before sending messages.'],
  ['Add a human review step', 'For changes to customer records, financial information or public content, decide who checks the result and when approval is required.'],
  ['Test with safe sample data', 'Try the workflow with fictional records. Check both the expected outcome and what happens when information is missing or a connection fails.'],
  ['Monitor and improve', 'Assign an owner, review results regularly and update the workflow when your services, team or integrations change.'],
];

export default function AutomationChecklist() {
  return <main className="section-padding-x pb-24 pt-32"><div className="mx-auto max-w-4xl"><p className="badge badge-yellow-v2">Practical guide</p><h1 className="mt-5 text-4xl font-semibold text-secondary">A practical automation checklist for service businesses</h1><p className="mt-5 text-lg leading-8 text-secondary/75">Use this checklist to choose useful automations while keeping your team and customers in control.</p><ol className="mt-10 space-y-7">{steps.map(([title, body], index) => <li key={title}><h2 className="text-xl font-semibold text-secondary">{index + 1}. {title}</h2><p className="mt-2 leading-7 text-secondary/75">{body}</p></li>)}</ol><p className="mt-10 leading-7 text-secondary/75">Schedulaa offers connected workflows and integrations; available triggers and actions depend on the tools and configuration you use.</p><div className="mt-8 flex flex-wrap gap-3"><Link className="btn btn-primary btn-md" href="/en/features">Explore features</Link><Link className="btn btn-secondary btn-md" href="/en/zapier">Explore integrations</Link></div></div></main>;
}
