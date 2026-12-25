import React from 'react';
import VentureShell from './VentureShell';

const Be3lyPage: React.FC = () => (
  <VentureShell
    name="Be3ly"
    accent="#5b6c66"
    tagline="Share a link, earn from the sale"
    path="/be3ly"
    status="Building"
    headline={<>Share a product.<br /><span className="text-[#0b6b5e]">Earn when it sells.</span></>}
    sub="Be3ly connects Egyptian shops with people who sell on WhatsApp and Instagram. We are still building it, so there is nothing to sign up for yet."
    pillars={[
      { title: 'The shop gets paid directly', text: 'The buyer pays the shop by InstaPay. Be3ly never holds the money.' },
      { title: 'Made for how Egypt sells', text: 'WhatsApp, Instagram and people you trust.' },
      { title: 'Not open yet', text: 'The link will appear here when it is.' },
    ]}
  />
);

export default Be3lyPage;
