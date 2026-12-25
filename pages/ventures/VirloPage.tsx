import React from 'react';
import VentureShell from './VentureShell';
import Film from '../../components/motion/Film';

const VirloPage: React.FC = () => (
  <VentureShell
    name="Virlo Studio"
    accent="#0b6b5e"
    tagline="Animated videos with your AI"
    path="/virlo"
    status="Live"
    externalUrl="https://www.virlo.studio"
    externalLabel="Make a video free"
    headline={<>One sentence in.<br /><span className="text-[#0b6b5e]">Finished video out.</span></>}
    sub="Tell Claude or ChatGPT your idea. Virlo Studio draws the video, with captions and music, on your own device."
    pillars={[
      { title: '49 styles', text: 'Pixel art, chalk, clay, paper and more.' },
      { title: 'No credits', text: 'It is drawn with code on your device, so nothing runs out and nothing is uploaded.' },
      { title: 'Windows app: next', text: 'Voices, screen recording and full editing. In private testing now.' },
    ]}
    previewLabel="Made with Virlo Studio"
    previewNote="The film shows the test version of the Windows app."
  >
    <div className="p-3 md:p-6">
      <ul className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-6 list-none p-0">
        {['heart', 'flamingo', 'knock', 'cloud'].map((name) => (
          <li key={name}><img src={`/media/virlo/${name}.webp`} alt="" loading="lazy" decoding="async" width={540} height={960} className="w-full rounded-xl" /></li>
        ))}
      </ul>
      <Film name="virlo" label="The Windows app opens a 28 second recording, cuts the silences, adds captions and shows the finished video." pause="Pause" play="Play" />
    </div>
  </VentureShell>
);

export default VirloPage;
