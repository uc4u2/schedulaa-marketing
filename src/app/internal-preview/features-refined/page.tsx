import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import FeaturesModernPreview from '@/components/marketing-preview/FeaturesModernPreview';
import B2FloatingControls from '@/components/marketing-preview/B2FloatingControls';
import '../[variant]/preview.css';
import '../c/showcase.css';
import '../d/showcase.css';
import '../d2/showcase.css';
import '../homepage/showcase.css';
import '../placement.css';
import '../payment-scene.css';
import '../homepage-b2/showcase.css';
import '../features-reuse/features.css';
import './refined.css';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Features refined preview', robots: { index: false, follow: false } };
export default function FeaturesRefined() {
  if (process.env.MARKETING_INTERNAL_PREVIEW !== '1') { notFound(); }
  return <><B2FloatingControls /><FeaturesModernPreview refined /></>;
}
