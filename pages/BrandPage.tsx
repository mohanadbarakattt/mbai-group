import React, { useEffect } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import Seo from '../components/Seo';
import { MBMark } from '../components/Logo';
import { PRODUCTS } from '../components/data/products';

const COLOURS = [
  { name: 'Ink', hex: '#0F201C', on: '#fff', use: 'Text, main buttons' },
  { name: 'Nile', hex: '#0B6B5E', on: '#fff', use: 'Links, founder block' },
  { name: 'Sun', hex: '#FFB71B', on: '#0F201C', use: 'Banners, contact, highlights' },
  { name: 'Night', hex: '#131A2B', on: '#fff', use: 'Clips and video' },
  { name: 'Paper', hex: '#F5F7F2', on: '#0F201C', use: 'Page background' },
];

const VOICE = [
  ['Say what it does.', 'TUT shows its sources.', 'Leveraging frontier AI for MENA travel.'],
  ['Talk to one person.', "Got an idea? We'll get it live in weeks.", 'Empowering businesses to scale.'],
  ['Only claim what is true.', '9 partners interested, none signed yet.', 'Trusted by leading partners.'],
];

/** Public brand sheet: logo files, colours, type, product colours and voice. */
const BrandPage: React.FC = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Seo title="Brand · MB AI Group" description="MB AI Group logo, colours, typeface and voice." path="/brand" />
      <Navigation />
      <main className="brand">
        <header className="wrap"><h1>MB AI Group brand</h1><p className="lede">Logo, colours, type and voice, in one page.</p></header>

        <section className="wrap">
          <h2>Logo</h2>
          <div className="brand-logos">
            <div style={{ background: '#fff' }}><MBMark size={88} ink="#0f201c" /></div>
            <div style={{ background: '#ffb71b' }}><MBMark size={88} ink="#0f201c" /></div>
            <div style={{ background: '#0b6b5e' }}><MBMark size={88} ink="#ffffff" /></div>
          </div>
          <p>One line draws the M and the B. Use it in Ink or white only, with clear space the height of the B's lower bowl. No boxes, gradients or shadows.</p>
          <p className="row"><a className="textlink" href="/brand/mbai-mark-ink.svg" download>Download ink SVG</a><a className="textlink" href="/brand/mbai-mark.svg" download>Download white SVG</a></p>
        </section>

        <section className="wrap">
          <h2>Colour</h2>
          <ul className="brand-colours">
            {COLOURS.map((c) => <li key={c.hex} style={{ background: c.hex, color: c.on }}><strong>{c.name}</strong><code>{c.hex}</code><span>{c.use}</span></li>)}
          </ul>
          <p>Each product also owns a colour. When a product is on screen, its colour fills the space around it.</p>
          <ul className="brand-tones">
            {PRODUCTS.map((p) => <li key={p.id} style={{ background: p.tone, color: p.on }}>{p.name}</li>)}
          </ul>
        </section>

        <section className="wrap">
          <h2>Type</h2>
          <p className="brand-type">Readex Pro <bdi lang="ar">ريدكس برو</bdi></p>
          <p>One typeface drawn for Arabic and Latin together, so both languages carry the same weight. SemiBold for headlines, Medium for buttons, Regular for text. Free under the SIL Open Font License.</p>
        </section>

        <section className="wrap">
          <h2>Voice</h2>
          <table>
            <thead><tr><th>Rule</th><th>Write</th><th>Not</th></tr></thead>
            <tbody>{VOICE.map(([r, y, n]) => <tr key={r}><th scope="row">{r}</th><td>{y}</td><td>{n}</td></tr>)}</tbody>
          </table>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default BrandPage;
