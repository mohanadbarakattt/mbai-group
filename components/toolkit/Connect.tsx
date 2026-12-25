import React, { useState } from 'react';
import { CopyButton } from './Toolkit';
import { JoinForm, useMember } from './member';
import Film from '../motion/Film';

type App = { id: string; name: string; steps: React.ReactNode[]; code?: string; note?: string };
const appsFor = (address: string): App[] => [
  { id: 'claude', name: 'Claude', steps: ['Open Customize, then Connectors.', 'Choose Add, then Add custom connector.', 'Paste your address and continue. It needs no sign-in.'], note: 'Works on every plan. The free plan allows one custom connector, and on Team and Enterprise an owner adds it.' },
  { id: 'chatgpt', name: 'ChatGPT', steps: ['On chatgpt.com, open Plugins and press the plus button.', 'Choose Add custom MCP server and paste your address.', 'Choose no authentication, then create it.'], note: 'OpenAI lists this for Business, Enterprise and Edu plans. On other plans, attach a kit’s single file to your chat instead: see AI Kits above.' },
  { id: 'grok', name: 'Grok', steps: ['Open grok.com/connectors.', 'Choose New Connector, then Custom.', 'Paste your address.'] },
  { id: 'claude-code', name: 'Claude Code', steps: ['Run this in a terminal.'], code: `claude mcp add --transport http mbai ${address}` },
  { id: 'cursor', name: 'Cursor', steps: ['Add this to ~/.cursor/mcp.json.'], code: `{ "mcpServers": { "mbai": { "url": "${address}" } } }` },
  { id: 'other', name: 'Other', steps: ['Look for “MCP server” or “custom connector” in the app’s settings.', 'Paste your address. The type is HTTP (also called Streamable HTTP), with no sign-in.'], note: 'For Gemini CLI: gemini mcp add --transport http mbai ' + address },
];

const Connect: React.FC = () => {
  const member = useMember();
  const [picked, setPicked] = useState('claude');
  const apps = appsFor(member?.address ?? 'https://mbai-group.com/mcp/YOUR-KEY'), app = apps.find((a) => a.id === picked)!;
  return (
    <section id="connect" aria-labelledby="connect-title" className="pt-8 mb-8">
      <div className="rounded-2xl bg-[#131a2b] text-white p-6 sm:p-10 grid lg:grid-cols-2 gap-10 min-w-0">
      <div className="min-w-0">
        <h2 id="connect-title" className="text-2xl md:text-3xl font-semibold mb-3" style={{ color: '#fff' }}>Give your AI the whole library</h2>
        <p className="text-white/80 mb-6 max-w-lg">Connect once. Then ask for a job in your own words, and your AI finds the right kit, skill, prompt or guide and follows it.</p>
        {member ? (
          <div className="mb-6">
            <p className="mb-2">Your address</p>
            <div className="flex flex-wrap items-center gap-3">
              <code className="font-mono text-[15px] sm:text-base rounded-md bg-white/10 px-4 py-2.5 break-all">{member.address}</code>
              <span className="text-[#0f201c]"><CopyButton text={member.address} label="Copy address" /></span>
            </div>
            <p className="mt-2 text-sm text-white/75">It is yours, so do not share it. Friends can get their own here.</p>
          </div>
        ) : <div className="mb-8"><JoinForm dark source="connector" why="Enter your email to get your own address" button="Get my address" /></div>}
        <p className="text-white/80 mb-2">Try asking:</p>
        <ul className="list-none p-0 m-0 space-y-1.5 text-[#ffb71b]">
          <li>“Use MB AI Group to plan a website for my bakery.”</li>
          <li>“Find a skill for cutting my photos to music.”</li>
          <li>“Can people read white text on #FFB71B?”</li>
        </ul>
        <Film name="connect" className="mt-8" label="A short animation: you ask your AI, it finds the right card in the library, follows its steps and finishes the job." pause="Pause" play="Play" />
      </div>
      <div className="min-w-0">
        <div role="group" aria-label="Your AI app" className="flex flex-wrap gap-2 mb-6">
          {apps.map((a) => (
            <button key={a.id} type="button" aria-pressed={app.id === a.id} onClick={() => setPicked(a.id)}
              className={`min-h-10 px-4 rounded-md text-sm transition-colors ${app.id === a.id ? 'bg-[#ffb71b] text-[#0f201c] font-medium' : 'bg-white/10 hover:bg-white/20'}`}>{a.name}</button>
          ))}
        </div>
        <div aria-live="polite" className="lg:min-h-56">
          <ol className="list-decimal pl-5 m-0 space-y-2">{app.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
          {app.code && (
            <div className="mt-4">
              <pre tabIndex={0} aria-label={`Setup for ${app.name}`} className="whitespace-pre-wrap break-words rounded-lg bg-white/10 p-4 text-[13px] leading-relaxed font-mono mb-3">{app.code}</pre>
              {member ? <span className="text-[#0f201c]"><CopyButton key={app.id} text={app.code} /></span> : <p className="m-0 text-sm text-white/75">Get your address first. It replaces YOUR-KEY.</p>}
            </div>
          )}
          {app.note && <p className="mt-4 text-sm text-white/75 break-words">{app.note}</p>}
        </div>
        <p className="mt-6 pt-5 border-t border-white/20 text-sm text-white/75">Free, no password. It can only read the library and do small sums: it cannot see your files or act for you. We count uses, and do not store what you ask.</p>
      </div>
    </div>
    </section>
  );
};

export default Connect;
