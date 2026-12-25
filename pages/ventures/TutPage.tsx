import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import VentureShell from './VentureShell';
import TutDemo from '../../components/demos/TutDemo';

const SHOTS = [
  { src: '/tut/tut-mobile-1.webp', alt: 'TUT home: Ask about Egypt. See where the answer came from.' },
  { src: '/tut/tut-mobile-2.webp', alt: 'TUT answers with the source page and the date it was checked' },
  { src: '/tut/tut-mobile-3.webp', alt: 'TUT Egypt Pass souvenir with a name in hieroglyphs' },
];
const LIVE = [
  'Answers that name the source page and the day it was checked.',
  'A free Egypt Pass with your name in hieroglyphs and a portrait as Tut or Cleopatra.',
  'Trip plans, practical info and checked local prices.',
  'Twelve languages, on any phone, with no app store.',
];
const NEXT = [
  'Tickets for the Grand Egyptian Museum and other sights.',
  'Licensed guides, stays and group trips.',
  'Museum maps and voice.',
  'Booking with partners, starting with pilots.',
];
const LINKS = [
  ['Egypt Guide', 'https://tutapp.co/guide'],
  ['Pharaoh Me', 'https://tutapp.co/pharaoh'],
  ['Free check-in', 'https://tutapp.co/checkin'],
  ['Partner applications', 'https://www.tutapp.co/partners'],
];

const TutDetails: React.FC = () => (
  <div className="space-y-8 mb-16">
    <nav aria-label="Explore TUT" className="flex flex-wrap gap-3">
      {LINKS.map(([label, href]) => <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="glass-btn rounded-xl px-4 py-2.5 text-sm inline-flex items-center gap-2">{label} <ArrowUpRight size={14} /></a>)}
    </nav>
    <div className="grid md:grid-cols-2 gap-6">
      {([["Live today", LIVE], ["On the way", NEXT]] as [string, string[]][]).map(([title, items]) => (
        <section key={title} className="glass-card rounded-2xl p-6 md:p-8">
          <h2 className="text-xl font-semibold mb-5">{title}</h2>
          <ul className="space-y-4 text-sm text-[#4d5f59] leading-relaxed">
            {items.map(text => <li key={text} className="flex gap-3"><span aria-hidden="true" className="w-1 h-1 mt-2 rounded-full bg-[#0b6b5e] shrink-0" />{text}</li>)}
          </ul>
        </section>
      ))}
    </div>
    <section aria-labelledby="tut-recognition" className="glass-card rounded-2xl overflow-hidden">
      <div className="grid md:grid-cols-2 items-center">
        <div className="p-6 md:p-8">
          <p className="text-[10px] uppercase tracking-[.2em] text-[#0b6b5e] mb-3">Recognition · GEF EIP 2026</p>
          <h2 id="tut-recognition" className="text-2xl font-semibold mb-4">Shortlisted to pitch.</h2>
          <p className="text-[#2c3f39] text-sm leading-relaxed">Global Entrepreneurship Festival (GEF), EIP programme 2026.</p>
          <p className="text-[#4d5f59] text-sm leading-relaxed mt-4">6–8 November 2026, JW Marriott New Cairo.</p>
        </div>
        <img src="/tut/gef-eip-shortlist.webp" alt="TUT shortlist artwork: Global Entrepreneurship Festival, EIP programme 2026" width={1200} height={627} loading="lazy" decoding="async" className="w-full" />
      </div>
    </section>
    <section aria-labelledby="tut-traction" className="glass-card rounded-2xl p-6 md:p-8">
      <p className="text-[10px] uppercase tracking-[.2em] text-[#0b6b5e] mb-3">Early traction · early November 2026</p>
      <h2 id="tut-traction" className="text-2xl font-semibold mb-6">A live product. Early partner interest.</h2>
      <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[['Live', 'Web app at tutapp.co'], ['9', 'Partners interested'], ['5', 'Asked for a pilot'], ['0', 'Signed partners yet']].map(([value, label]) => (
          <div key={label} className="rounded-xl bg-[#0f201c]/[.03] border border-[#0f201c]/10 px-4 py-5"><dd className="text-3xl font-medium mb-2">{value}</dd><dt className="text-xs text-[#4d5f59]">{label}</dt></div>
        ))}
      </dl>
      <p className="text-xs text-[#5b6c66] mt-3">Counted from partner emails up to 4 November 2026.</p>
    </section>
  </div>
);

const TutPage: React.FC = () => (
  <VentureShell
    name="TUT"
    accent="#0b6b5e"
    tagline="AI Travel Guide for Egypt"
    path="/tut"
    status="Live"
    externalUrl="https://tutapp.co"
    externalLabel="Open tutapp.co"
    headline={<>Ask about Egypt.<br /><span className="text-[#0b6b5e]">See where the answer came from.</span></>}
    sub="A free AI travel guide for Egypt in twelve languages, including Egyptian Arabic and Franco. Every answer names its source."
    details={<TutDetails />}
    pillars={[
      { title: 'Free for travellers', text: 'No subscription and no paid pass.' },
      { title: 'Free to list for partners', text: 'Guides, hotels and dive centres can apply. TUT takes a share only when it brings a booking.' },
      { title: 'Partners are checked', text: 'We ask for the company registration and, where needed, the tourism licence.' },
    ]}
    previewLabel="See it, then try it"
    previewNote="The chat here is a scripted sample. The live guide is at tutapp.co/guide."
  >
    <div className="p-3 md:p-6 space-y-6">
      <img src="/tut/tut-desktop.webp" alt="TUT on desktop" loading="lazy" decoding="async" width={1280} height={800} className="w-full rounded-2xl border border-[#0f201c]/10" />
      <div className="grid grid-cols-3 gap-3 md:gap-6">
        {SHOTS.map(s => <img key={s.src} src={s.src} alt={s.alt} loading="lazy" decoding="async" width={600} height={1298} className="w-full rounded-2xl border border-[#0f201c]/10" />)}
      </div>
      <section aria-label="Try TUT" className="rounded-2xl overflow-hidden border border-[#0f201c]/10">
        <TutDemo />
      </section>
    </div>
  </VentureShell>
);
export default TutPage;
