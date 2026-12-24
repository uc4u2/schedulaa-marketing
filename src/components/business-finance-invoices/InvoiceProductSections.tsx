'use client';

import { useEffect, useRef, useState } from 'react';
import { closestFeatureIndex } from './scrollActivation';
import './invoice-product-sections.css';

type Feature = { title: string; body: string };

export function InvoiceClaritySection() {
  const points = ['Carry approved estimate details into the invoice.', 'See payment status alongside the work.', 'Record offline payments on the invoice.'];
  return <section className="invoice-clarity main-container" aria-labelledby="invoice-clarity-title">
    <div className="invoice-clarity-copy"><span className="invoice-section-kicker">A clearer way to bill</span><h2 id="invoice-clarity-title">The details stay together. So you can keep moving.</h2><p>From the first quote to the final payment, keep the information you need in one connected workflow.</p><ul>{points.map(point => <li key={point}><span aria-hidden="true">✓</span>{point}</li>)}</ul></div>
    <div className="invoice-clarity-visual" role="img" aria-label="Illustrative invoice activity showing an estimate, invoice and payment for NorthStar HVAC.">
      <div className="invoice-clarity-orbit invoice-orbit-one"/><div className="invoice-clarity-orbit invoice-orbit-two"/>
      <div className="invoice-record"><header><div><small>NORTHSTAR HVAC</small><strong>Invoice activity</strong></div><span>Invoice #1082</span></header><div className="invoice-record-person"><span>DC</span><div><strong>Daniel Carter</strong><small>Air conditioning repair</small></div><b>$850.00</b></div><div className="invoice-record-timeline"><div><i>✓</i><span><b>Estimate approved</b><small>Ready to invoice</small></span></div><div><i>✓</i><span><b>Invoice created</b><small>Payment link ready</small></span></div><div><i className="invoice-record-last">✓</i><span><b>Payment received</b><small>Recorded on the invoice</small></span></div></div></div>
      <div className="invoice-record-status"><span>✓</span><div><strong>Payment recorded</strong><small>Invoice marked paid</small></div></div>
    </div>
  </section>;
}

const scenes = [
  { label: 'Estimate', eyebrow: 'ESTIMATE #1048', title: 'Air conditioning repair', caption: 'Prepared for Daniel Carter', badge: 'Ready to send', rows: [['AC repair', '$650.00'], ['Replacement parts', '$200.00']], footer: 'Total estimate' },
  { label: 'Invoice', eyebrow: 'INVOICE #1082', title: 'Invoice details', caption: 'NorthStar HVAC · Daniel Carter', badge: 'Awaiting payment', rows: [['AC repair', '$650.00'], ['Replacement parts', '$200.00']], footer: 'Amount due' },
  { label: 'Invoice detail', eyebrow: 'INVOICE SUMMARY', title: 'Everything in one place', caption: 'Items, terms and payment status', badge: 'Awaiting payment', rows: [['Service and parts', '$850.00'], ['Payment status', 'Awaiting payment']], footer: 'Invoice total' },
  { label: 'Payment instructions', eyebrow: 'PAYMENT OPTIONS', title: 'Make the next step clear', caption: 'Add notes and instructions to your invoice', badge: 'Ready to share', rows: [['Payment link', 'Ready'], ['Payment instructions', 'Included']], footer: 'Invoice total' },
] as const;
const sceneNotes = [
  ['Estimate ready', 'Details prepared for review'],
  ['Invoice created', 'Approved work carried forward'],
  ['Invoice details', 'Terms and totals together'],
  ['Ready to share', 'Payment details included'],
] as const;

export function InvoiceFeatureShowcase({ features }: { features: Feature[] }) {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const section = sectionRef.current;
      if (!section) { return; }
      const bounds = section.getBoundingClientRect();
      const line = window.innerHeight * 0.48;
      if (bounds.top > line || bounds.bottom < line) { return; }
      const items = Array.from(section.querySelectorAll<HTMLElement>('.invoice-stack-card'));
      if (!items.length) { return; }
      const index = closestFeatureIndex(items.map(item => item.getBoundingClientRect()), line);
      setActive(index);
    };
    const schedule = () => { if (!frame) { frame = window.requestAnimationFrame(update); } };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();
    return () => { window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); if (frame) { window.cancelAnimationFrame(frame); } };
  }, []);
  return <section ref={sectionRef} className="invoice-features main-container" aria-labelledby="invoice-features-title">
    <div className="invoice-features-heading"><span className="invoice-section-kicker">Estimates, invoices &amp; payments</span><h2 id="invoice-features-title">Less busywork between the job and getting paid.</h2><p>Build a clear estimate, create an invoice and give customers the details they need to pay.</p><span className="invoice-stack-progress" aria-hidden="true">{String(active + 1).padStart(2, '0')} / 04</span></div>
    <div className="invoice-stack">{features.map((item,index) => {
      const scene = scenes[index];
      return <div className="invoice-stack-slot" key={item.title}><article className="invoice-stack-card" data-scene={index} style={{ '--stack-index': index } as React.CSSProperties}><div className="invoice-stack-copy"><span className="invoice-section-kicker">{scene.label}</span><h3>{item.title}</h3><p>{item.body}</p></div><div className="invoice-stack-visual" data-scene={index} aria-label={`Illustrative ${scene.label.toLowerCase()} for NorthStar HVAC`} role="img"><div className="invoice-feature-document"><header><div><small>{scene.eyebrow}</small><strong className="invoice-stack-document-title">{scene.title}</strong><p>{scene.caption}</p></div><span>{scene.badge}</span></header><div className="invoice-feature-rows">{scene.rows.map(([label,value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div><div className="invoice-feature-total"><span>{scene.footer}</span><strong>$850.00</strong></div><div className="invoice-feature-action">{scene.label}</div></div><div className="invoice-feature-float"><span>✓</span><div><strong>{sceneNotes[index][0]}</strong><small>{sceneNotes[index][1]}</small></div></div></div></article></div>;
    })}</div>
  </section>;
}
