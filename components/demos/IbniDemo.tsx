import React, { useState } from 'react';
import { MessageCircle, Minus, Plus, Store } from 'lucide-react';

const ITEMS = [
  { id: 'bag', name: 'Canvas bag', price: 450, colour: '#f59e6c' },
  { id: 'scarf', name: 'Cotton scarf', price: 220, colour: '#8fb8f0' },
  { id: 'candle', name: 'Oud candle', price: 180, colour: '#f2c84b' },
];
const PAY = ['Cash on delivery', 'InstaPay', 'Wallet'];

/** Example shop: fill the basket and see the order message the seller would receive. Nothing is sent. */
const IbniDemo: React.FC = () => {
  const [qty, setQty] = useState<Record<string, number>>({ bag: 1 });
  const [pay, setPay] = useState(PAY[0]);
  const [sent, setSent] = useState(false);
  const change = (id: string, by: number) => { setSent(false); setQty((q) => ({ ...q, [id]: Math.max(0, Math.min(9, (q[id] || 0) + by)) })); };
  const lines = ITEMS.filter((i) => qty[i.id]);
  const total = lines.reduce((sum, i) => sum + i.price * qty[i.id], 0);

  return (
    <div className="w-full h-full grid md:grid-cols-2 text-[#0f201c]" style={{ background: '#fff8ec' }}>
      <div className="p-5">
        <p className="flex items-center gap-2 font-semibold"><Store size={18} aria-hidden /> Layla Boutique</p>
        <p className="text-sm text-[#4d5f59]">Example shop. What your customer sees.</p>
        <ul className="mt-4 space-y-2">
          {ITEMS.map((i) => (
            <li key={i.id} className="flex items-center gap-3 rounded-lg bg-white p-2.5">
              <span className="h-11 w-11 rounded-md shrink-0" style={{ background: i.colour }} aria-hidden />
              <span className="flex-1 text-sm"><strong className="block font-medium">{i.name}</strong>EGP {i.price}</span>
              <button type="button" aria-label={`Remove one ${i.name}`} onClick={() => change(i.id, -1)} className="h-9 w-9 grid place-items-center rounded-md border border-[#d6ddd6]"><Minus size={14} /></button>
              <span className="w-4 text-center text-sm" aria-live="polite">{qty[i.id] || 0}</span>
              <button type="button" aria-label={`Add one ${i.name}`} onClick={() => change(i.id, 1)} className="h-9 w-9 grid place-items-center rounded-md border border-[#d6ddd6]"><Plus size={14} /></button>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Payment">
          {PAY.map((p) => (
            <button key={p} type="button" aria-pressed={pay === p} onClick={() => { setPay(p); setSent(false); }}
              className={`px-3 py-2 rounded-md text-sm border ${pay === p ? 'bg-[#0f201c] text-white border-[#0f201c]' : 'bg-white border-[#d6ddd6]'}`}>{p}</button>
          ))}
        </div>
        <button type="button" disabled={!total} onClick={() => setSent(true)} className="btn-primary mt-4 w-full min-h-12 rounded-md flex items-center justify-center gap-2 disabled:opacity-40">
          <MessageCircle size={17} aria-hidden /> Order on WhatsApp · EGP {total}
        </button>
      </div>
      <div className="p-5 flex flex-col min-h-[300px]" style={{ background: '#e4ddd3' }}>
        <p className="text-sm text-[#4d5f59]">What lands on your phone.</p>
        <div className="flex-1 flex items-center" aria-live="polite">
          {sent ? (
            <div className="reveal w-full max-w-[300px] rounded-lg rounded-tl-none bg-white p-4 text-sm leading-relaxed shadow-sm">
              <strong className="font-semibold">New order</strong>
              {lines.map((i) => <span key={i.id} className="flex justify-between gap-4"><span>{qty[i.id]} × {i.name}</span><span>EGP {i.price * qty[i.id]}</span></span>)}
              <span className="mt-2 pt-2 border-t border-[#d6ddd6] flex justify-between font-semibold"><span>Total</span><span>EGP {total}</span></span>
              <span className="block mt-2">Payment: {pay}<br />Address: 12 Example St, Assiut</span>
            </div>
          ) : <p className="text-[#4d5f59]">Pick a few items, then press the order button. This is a demo, so nothing is sent.</p>}
        </div>
      </div>
    </div>
  );
};

export default IbniDemo;
