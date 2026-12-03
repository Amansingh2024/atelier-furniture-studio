'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  Trash2,
} from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { SHOWROOMS } from '@/data/furniture';
import { useShortlist } from '@/components/shortlist-provider';
import { cn, assetPath } from '@/lib/utils';

const INQUIRY_TYPES = [
  'Private Residence',
  'Architecture & Trade',
  'Bespoke Commission',
  'Press & Exhibitions',
] as const;

export function ContactPageClient() {
  const { shortlist, updateQuantity, removeFromShortlist, clearShortlist } =
    useShortlist();

  const [inquiryType, setInquiryType] =
    React.useState<(typeof INQUIRY_TYPES)[number]>('Private Residence');
  const [selectedGallery, setSelectedGallery] = React.useState(SHOWROOMS[0].city);
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [practice, setPractice] = React.useState('');
  const [city, setCity] = React.useState('');
  const [timeline, setTimeline] = React.useState('2–4 Months');
  const [requestSamples, setRequestSamples] = React.useState(true);
  const [notes, setNotes] = React.useState('');
  const [submitted, setSubmitted] = React.useState(false);

  const activeRoom =
    SHOWROOMS.find((r) => r.city === selectedGallery) ?? SHOWROOMS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-zinc-950 transition-colors duration-300 dark:bg-[#0c0c0b] dark:text-zinc-50">
      <SiteHeader />

      <main className="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-24">
        {/* Breadcrumb & Hero Header */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-zinc-500 transition-colors hover:text-zinc-950 dark:hover:text-zinc-50"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Atelier Showcase</span>
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-8 border-b border-zinc-200 pb-12 dark:border-zinc-800 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-3 text-xs uppercase tracking-[0.22em] text-zinc-500">
              Concierge & Trade Desk
            </p>
            <h1 className="text-4xl font-normal uppercase tracking-[0.02em] md:text-6xl">
              Contact Atelier
            </h1>
          </div>
          <p className="text-base font-light leading-relaxed text-zinc-600 dark:text-zinc-400 lg:col-span-5">
            Schedule a private gallery viewing in Milan, Kyoto, or New York, request
            physical timber and textile sample boxes, or commission custom dimensions
            with our studio team.
          </p>
        </div>

        {/* Main 2-Column Layout */}
        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left Column: Interactive Gallery Cards + Attached Shortlist */}
          <div className="space-y-10 lg:col-span-5">
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.2em] text-zinc-500">
                Global Showrooms
              </p>
              <div className="space-y-3">
                {SHOWROOMS.map((room) => {
                  const active = selectedGallery === room.city;
                  return (
                    <button
                      key={room.city}
                      type="button"
                      onClick={() => setSelectedGallery(room.city)}
                      className={cn(
                        'w-full border p-5 text-left transition-colors',
                        active
                          ? 'border-zinc-950 bg-white dark:border-zinc-200 dark:bg-zinc-950'
                          : 'border-zinc-200 bg-transparent hover:border-zinc-400 dark:border-zinc-800'
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-normal uppercase tracking-[0.14em]">
                          {room.city}
                        </span>
                        <span className="text-[11px] font-light text-zinc-500">
                          {room.hours}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs font-light text-zinc-600 dark:text-zinc-400">
                        {room.address}
                      </p>
                      {active && (
                        <div className="mt-4 space-y-1.5 border-t border-zinc-200 pt-3 text-xs text-zinc-700 dark:border-zinc-800 dark:text-zinc-300">
                          <p className="font-normal">{room.director}</p>
                          <p className="inline-flex items-center gap-2 font-light">
                            <Phone className="h-3.5 w-3.5 text-zinc-400" />
                            {room.phone}
                          </p>
                          <p className="flex items-center gap-2 font-light">
                            <Mail className="h-3.5 w-3.5 text-zinc-400" />
                            {room.email}
                          </p>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Attached Shortlist Management */}
            <div className="border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="flex items-center justify-between border-b border-zinc-200 pb-3 dark:border-zinc-800">
                <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                  Shortlisted Editions ({shortlist.reduce((a, b) => a + b.quantity, 0)})
                </p>
                <Link
                  href="/#collection"
                  className="text-[11px] uppercase tracking-[0.14em] underline underline-offset-4"
                >
                  Browse Collection
                </Link>
              </div>

              {shortlist.length === 0 ? (
                <p className="mt-4 text-xs font-light leading-relaxed text-zinc-500">
                  No pieces attached yet. You may submit a general inquiry or select
                  furniture editions from the collection to include their exact finish
                  specifications.
                </p>
              ) : (
                <ul className="mt-4 space-y-4">
                  {shortlist.map((entry) => (
                    <li
                      key={`${entry.piece.id}-${entry.swatchName}`}
                      className="group flex items-center justify-between gap-3 border-b border-zinc-100 pb-3 last:border-0 last:pb-0 dark:border-zinc-800"
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-14 shrink-0 overflow-hidden border border-zinc-200 dark:border-zinc-800">
                          <img
                            src={assetPath(entry.swatchImage)}
                            alt={entry.piece.name}
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                          />
                        </div>
                        <div>
                          <p className="text-xs font-normal">{entry.piece.name}</p>
                          <p className="text-[11px] font-light text-zinc-500">
                            {entry.swatchName}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            updateQuantity(entry.piece.id, entry.swatchName, -1)
                          }
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-zinc-300 dark:border-zinc-700"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-4 text-center text-xs">{entry.quantity}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() =>
                            updateQuantity(entry.piece.id, entry.swatchName, 1)
                          }
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-zinc-300 dark:border-zinc-700"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          aria-label="Remove item"
                          onClick={() =>
                            removeFromShortlist(entry.piece.id, entry.swatchName)
                          }
                          className="ml-1 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Right Column: Full Atelier Contact Form */}
          <div className="border border-zinc-200 bg-white p-7 dark:border-zinc-800 dark:bg-zinc-950 md:p-10 lg:col-span-7">
            {submitted ? (
              <div className="flex min-h-[420px] flex-col items-start justify-center">
                <CheckCircle2 className="h-10 w-10 text-emerald-700 dark:text-emerald-400" />
                <h2 className="mt-5 text-3xl font-normal">
                  Your Atelier Dossier Is Confirmed
                </h2>
                <p className="mt-4 max-w-lg text-sm font-light leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Thank you, <span className="font-normal text-zinc-900 dark:text-zinc-100">{name}</span>. Your{' '}
                  <span className="font-normal">{inquiryType}</span> inquiry has been routed to{' '}
                  <span className="font-normal text-zinc-900 dark:text-zinc-100">{activeRoom.director}</span> at our{' '}
                  <span className="font-normal">{selectedGallery}</span> studio. We will reply to{' '}
                  <span className="font-normal">{email}</span> within one business day
                  {requestSamples ? ' with dispatch tracking for your physical material sample box' : ''}.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setPractice('');
                      setCity('');
                      setNotes('');
                      clearShortlist();
                    }}
                    className="rounded-full bg-zinc-950 px-6 py-3 text-xs uppercase tracking-[0.16em] text-white dark:bg-zinc-50 dark:text-zinc-950"
                  >
                    New Consultation
                  </button>
                  <Link
                    href="/"
                    className="rounded-full border border-zinc-300 px-6 py-3 text-xs uppercase tracking-[0.16em] dark:border-zinc-700"
                  >
                    Return Home
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-7">
                <div>
                  <p className="mb-3 text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                    01 · Nature of Inquiry
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {INQUIRY_TYPES.map((type) => {
                      const active = inquiryType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setInquiryType(type)}
                          className={cn(
                            'rounded-full border px-4 py-2 text-xs uppercase tracking-[0.12em] transition-colors',
                            active
                              ? 'border-zinc-950 bg-zinc-950 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                              : 'border-zinc-300 text-zinc-700 hover:border-zinc-950 dark:border-zinc-700 dark:text-zinc-300'
                          )}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-[11px] uppercase tracking-[0.15em] text-zinc-500"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Rohan Kapoor"
                      className="w-full rounded-none border-b border-zinc-300 bg-transparent py-2.5 text-base outline-none focus:border-zinc-950 dark:border-zinc-700 dark:focus:border-zinc-100 md:text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-[11px] uppercase tracking-[0.15em] text-zinc-500"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="rohan@atelier.com"
                      className="w-full rounded-none border-b border-zinc-300 bg-transparent py-2.5 text-base outline-none focus:border-zinc-950 dark:border-zinc-700 dark:focus:border-zinc-100 md:text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-practice"
                      className="mb-2 block text-[11px] uppercase tracking-[0.15em] text-zinc-500"
                    >
                      Architecture Practice / Studio
                    </label>
                    <input
                      id="contact-practice"
                      type="text"
                      value={practice}
                      onChange={(e) => setPractice(e.target.value)}
                      placeholder="Optional"
                      className="w-full rounded-none border-b border-zinc-300 bg-transparent py-2.5 text-base outline-none focus:border-zinc-950 dark:border-zinc-700 dark:focus:border-zinc-100 md:text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-city"
                      className="mb-2 block text-[11px] uppercase tracking-[0.15em] text-zinc-500"
                    >
                      Project City & Country
                    </label>
                    <input
                      id="contact-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Mumbai, India"
                      className="w-full rounded-none border-b border-zinc-300 bg-transparent py-2.5 text-base outline-none focus:border-zinc-950 dark:border-zinc-700 dark:focus:border-zinc-100 md:text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-gallery"
                      className="mb-2 block text-[11px] uppercase tracking-[0.15em] text-zinc-500"
                    >
                      Preferred Gallery
                    </label>
                    <select
                      id="contact-gallery"
                      value={selectedGallery}
                      onChange={(e) => setSelectedGallery(e.target.value)}
                      className="w-full rounded-none border-b border-zinc-300 bg-transparent py-2.5 text-base outline-none focus:border-zinc-950 dark:border-zinc-700 dark:bg-zinc-950 dark:focus:border-zinc-100 md:text-sm"
                    >
                      {SHOWROOMS.map((room) => (
                        <option key={room.city} value={room.city}>
                          {room.city}
                        </option>
                      ))}
                      <option value="Virtual Studio Consultation">
                        Virtual Studio Consultation
                      </option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-timeline"
                      className="mb-2 block text-[11px] uppercase tracking-[0.15em] text-zinc-500"
                    >
                      Target Installation Window
                    </label>
                    <select
                      id="contact-timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full rounded-none border-b border-zinc-300 bg-transparent py-2.5 text-base outline-none focus:border-zinc-950 dark:border-zinc-700 dark:bg-zinc-950 dark:focus:border-zinc-100 md:text-sm"
                    >
                      <option value="Immediate / Stock Check">Immediate / Stock Check</option>
                      <option value="2–4 Months">2–4 Months</option>
                      <option value="4–6 Months">4–6 Months</option>
                      <option value="Architectural Planning (6+ Months)">
                        Architectural Planning (6+ Months)
                      </option>
                    </select>
                  </div>
                </div>

                <label className="flex cursor-pointer items-center gap-3 border border-zinc-200 p-4 text-xs dark:border-zinc-800">
                  <input
                    type="checkbox"
                    checked={requestSamples}
                    onChange={(e) => setRequestSamples(e.target.checked)}
                    className="h-4 w-4 accent-zinc-950 dark:accent-zinc-100"
                  />
                  <span className="font-light text-zinc-700 dark:text-zinc-300">
                    Include a complimentary timber, travertine, and bouclé swatch box with
                    2D/3D CAD specification sheets.
                  </span>
                </label>

                <div>
                  <label
                    htmlFor="contact-notes"
                    className="mb-2 block text-[11px] uppercase tracking-[0.15em] text-zinc-500"
                  >
                    Architectural Brief & Customizations
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tell us about your space, preferred finishes, custom table lengths, or viewing date..."
                    className="w-full resize-none rounded-none border-b border-zinc-300 bg-transparent py-2.5 text-base outline-none focus:border-zinc-950 dark:border-zinc-700 dark:focus:border-zinc-100 md:text-sm"
                  />
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="inline-flex items-center gap-1.5 text-xs font-light text-zinc-500">
                    <MapPin className="h-3.5 w-3.5" />
                    Directing to {selectedGallery}
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-zinc-950 px-8 py-3.5 text-xs uppercase tracking-[0.18em] text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
                  >
                    <span>Send Atelier Request</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

