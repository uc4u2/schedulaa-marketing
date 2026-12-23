'use client';

import { useState } from 'react';
import Link from 'next/link';
import './customer-journey.css';

const stages = [
  { title: 'Get online', label: 'A welcoming online home', text: 'Bloom Wellness Studio showcases its services and gives visitors a simple way to book.', visual: 'Bloom Wellness Studio', detail: 'Facials · Wellness · Book online', href: '/en/website-builder', link: 'Explore Website Builder' },
  { title: 'Get booked', label: 'Find the right appointment', text: 'Sophia chooses a service and an available appointment time that works for her.', visual: 'Hydrating Facial', detail: 'Thursday · 10:30 AM', href: '/en/booking', link: 'Explore Online Booking' },
  { title: 'Get paid', label: 'Make payment convenient', text: 'Offer Sophia a convenient way to pay for a service through a supported payment workflow.', visual: '$120.00', detail: 'Payment received', href: '/en/business-finance/invoices', link: 'Explore Payments' },
  { title: 'Bring them back', label: 'Know your customer', text: 'The team can see Sophia’s appointments and relevant financial activity in her client record.', visual: 'Sophia Bennett', detail: 'Upcoming appointment · May 14', href: '/en/marketing/clients-360', link: 'Explore Client 360' },
];

export default function CustomerJourney() {
  const [active, setActive] = useState(0);
  return <section className="customer-journey" aria-labelledby="journey-title"><div className="customer-journey-inner"><div className="journey-heading"><h2 id="journey-title">From the first click to the next appointment.</h2><p>Your website, bookings, payments and customer relationships work together, so you can spend more time growing your business.</p></div><div className="journey-grid">{stages.map((stage, index) => <article key={stage.title} className={`journey-card journey-card-${index + 1}`} data-active={active === index}><h3><button type="button" aria-expanded={active === index} aria-controls={`journey-panel-${index}`} onClick={() => setActive(index)}><span>0{index + 1}</span>{stage.title}<b aria-hidden="true">{active === index ? '−' : '+'}</b></button></h3><div id={`journey-panel-${index}`} hidden={active !== index} className="journey-panel"><div className="journey-visual"><span>{stage.label}</span><strong>{stage.visual}</strong><small>{stage.detail}</small></div><p>{stage.text}</p><Link href={stage.href}>{stage.link} <span aria-hidden="true">→</span></Link></div></article>)}</div></div></section>;
}
