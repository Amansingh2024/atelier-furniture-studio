import type { Metadata } from 'next';
import { ContactPageClient } from '@/components/contact-page-client';

export const metadata: Metadata = {
  title: 'Contact & Showrooms — Atelier Studio',
  description:
    'Book a private showroom appointment in Milan, Kyoto, or New York, or request material swatches and architectural CAD dossiers.',
};

export default function ContactPage() {
  return <ContactPageClient />;
}

