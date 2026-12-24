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
    sub={'IBNI ("build me" in Arabic) gives Egyptian sellers an online store without code. Customers order or book from one link, and the order reaches you on WhatsApp with the items, address, total and payment method.'}
    pillars={[
      { title: 'Orders arrive ready', text: 'The customer fills the basket and sends you one tidy WhatsApp message from their own phone. Every order is also saved in your dashboard.' },
      { title: 'Paid the Egyptian way', text: 'Cash on delivery, InstaPay or a mobile wallet, with the transfer screenshot attached to the order. The money goes straight to you and IBNI takes no commission.' },
      { title: 'Bookings without clashes', text: 'Salons and clinics can take appointments from the same link. Try it free for 7 days, then plans start at $7 a month.' },
    ]}
    previewLabel="Try an example shop"
    previewNote="The real product runs at ibni.app. This is a small example of how an order reaches the seller."
  >
    <img src="/media/ibni-store.webp" alt="IBNI home page in Arabic" loading="lazy" decoding="async" className="w-full rounded-2xl border border-[#0f201c]/10 mb-8" />
    <IbniDemo />
  </VentureShell>
);

export default IbniPage;
