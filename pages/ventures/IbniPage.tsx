import React from 'react';
import VentureShell from './VentureShell';
import IbniDemo from '../../components/demos/IbniDemo';

const IbniPage: React.FC = () => (
  <VentureShell
    name="IBNI"
    accent="#0b6b5e"
    tagline="Online Store, WhatsApp Orders and Bookings"
    path="/ibni"
    status="Live"
    externalUrl="https://ibni.app"
    externalLabel="Open ibni.app"
    headline={<>Your store, your orders,<br /><span className="text-[#0b6b5e]">your bookings. One link.</span></>}
    sub={'IBNI ("build me" in Arabic) gives Egyptian sellers an online store without code. Customers order or book from one link, and you get it on WhatsApp.'}
    pillars={[
      { title: 'Orders arrive ready', text: 'One tidy WhatsApp message with the items, address and total. Also saved in your dashboard.' },
      { title: 'Paid the Egyptian way', text: 'Cash on delivery, InstaPay or a wallet. The money goes straight to you, with no commission.' },
      { title: 'Bookings without clashes', text: 'Salons and clinics take appointments from the same link. Free for 7 days, then from $7 a month.' },
    ]}
    previewLabel="Try an example shop"
    previewNote="A small example. The real product is at ibni.app."
  >
    <img src="/media/ibni-store.webp" alt="IBNI home page in Arabic" loading="lazy" decoding="async" className="w-full rounded-2xl border border-[#0f201c]/10 mb-8" />
    <IbniDemo />
  </VentureShell>
);

export default IbniPage;
