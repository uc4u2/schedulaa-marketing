import Link from 'next/link';
import blogPosts from '@/legacy-content/blog/posts';
import EditorialCarousel from './EditorialCarousel';
import { formatEditorialDate } from './editorialDate';

const selected = [
  { slug: 'fix-scheduling-chaos', label: 'TEAM OPERATIONS', color: '#e4edff', icon: 'schedule', summary: 'Explore ways to bring team schedules and daily operations together.' },
  { slug: 'scheduling-and-booking-together', label: 'BOOKING', color: '#dff4f2', icon: 'booking', summary: 'See why customer bookings and staff availability belong in the same conversation.' },
  { slug: 'smarter-invoice-system-service-businesses', label: 'FINANCE', color: '#fff0df', icon: 'invoice', summary: 'Explore how invoicing connects with the work your business does.' },
  { slug: 'client-journey', label: 'CUSTOMERS', color: '#f6e5ea', icon: 'booking', summary: 'Think through the moments that shape a customer relationship.' },
  { slug: 'multi-location-operations', label: 'OPERATIONS', color: '#e6f1e8', icon: 'schedule', summary: 'Explore connected operations across multiple locations.' },
  { slug: 'too-many-tools-cost', label: 'BUSINESS GROWTH', color: '#eee9fa', icon: 'invoice', summary: 'Consider the hidden costs of disconnected tools.' },
];


function Illustration({ kind }: { kind: string }) {
  return <svg viewBox="0 0 400 175" fill="none" role="img" aria-label="" className="h-full w-full" aria-hidden="true">
    <rect x="77" y="22" width="246" height="132" rx="16" fill="white" opacity=".88" />
    <rect x="96" y="42" width="108" height="8" rx="4" fill="#233f70" opacity=".75" />
    <rect x="96" y="60" width="180" height="5" rx="2.5" fill="#dce5ef" />
    {kind === 'schedule' ? <><path d="M102 94h196M102 119h196M153 82v49M204 82v49M255 82v49" stroke="#dce5ef" strokeWidth="2"/><rect x="109" y="86" width="37" height="17" rx="5" fill="#9abcf5"/><rect x="211" y="109" width="37" height="17" rx="5" fill="#ffc398"/><rect x="262" y="86" width="30" height="17" rx="5" fill="#83d1bb"/></> : kind === 'booking' ? <><rect x="98" y="82" width="97" height="46" rx="10" fill="#dceafc"/><path d="M111 103h72M122 91v22M145 91v22M168 91v22" stroke="#7da8df" strokeWidth="2"/><rect x="214" y="84" width="73" height="35" rx="17.5" fill="#b8eadb"/><path d="m238 101 6 6 13-14" stroke="#258563" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></> : <><rect x="98" y="82" width="125" height="7" rx="3.5" fill="#dce5ef"/><rect x="98" y="100" width="90" height="7" rx="3.5" fill="#dce5ef"/><rect x="230" y="95" width="65" height="30" rx="15" fill="#cdf1df"/><path d="m246 109 5 5 10-10" stroke="#28865e" strokeWidth="3" strokeLinecap="round"/></>}
  </svg>;
}

export default function EditorialGuides() {
  return <section className="bg-[#f7f9fc] py-20" aria-labelledby="editorial-guides-heading"><div className="main-container"><div className="mx-auto max-w-2xl text-center"><p className="text-sm font-semibold uppercase tracking-widest text-[#984015]">Education &amp; insights</p><h2 id="editorial-guides-heading" className="mt-4">Ideas to grow your business.</h2><p className="mt-4 text-lg text-[#42556b]">Explore practical guides, insights and strategies for running a smarter service business.</p></div><div className="mt-12"><EditorialCarousel>{selected.map(item => { const post = blogPosts.find(entry => entry.slug === item.slug); if (!post) { return null; } const formatted = formatEditorialDate(post.datePublished); return <article key={item.slug} className="overflow-hidden rounded-2xl bg-white shadow-[0_12px_36px_rgba(33,54,83,.06)]"><div className="h-44 overflow-hidden" style={{background:item.color}}><Illustration kind={item.icon}/></div><div className="p-6 text-center"><p className="text-xs font-bold tracking-wider text-[#52677d]">{item.label}</p><h3 className="mt-3 text-xl font-semibold leading-snug text-[#17283f]"><Link href={`/en/blog/${item.slug}`}>{post.title}</Link></h3><p className="mt-3 text-sm leading-6 text-[#536478]">{item.summary}</p>{formatted && <time dateTime={post.datePublished} className="text-xs text-[#65778b]">{formatted}</time>}<Link className="mt-4 inline-block font-semibold text-[#2453a5]" href={`/en/blog/${item.slug}`}>Read article →</Link></div></article>; })}</EditorialCarousel></div><div className="mt-10 text-center"><Link href="/en/blog" className="font-semibold text-[#2453a5] underline underline-offset-4">Explore all insights</Link></div></div></section>;
}
