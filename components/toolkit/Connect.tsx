import React, { useState } from 'react';
import { CopyButton } from './Toolkit';

const URL_ = 'https://mbai-group.com/mcp';
type App = { id: string; name: string; steps: React.ReactNode[]; code?: string; note?: string };
const APPS: App[] = [
  { id: 'claude', name: 'Claude', steps: ['Open Customize, then Connectors.', 'Choose Add, then Add custom connector.', 'Paste the address and continue. It needs no sign-in.'], note: 'Works on every plan. The free plan allows one custom connector, and on Team and Enterprise an owner adds it.' },
  { id: 'chatgpt', name: 'ChatGPT', steps: ['On chatgpt.com, open Plugins and press the plus button.', 'Choose Add custom MCP server and paste the address.', 'Choose no authentication, then create it.'], note: 'OpenAI lists this for Business, Enterprise and Edu plans. On other plans, attach a kit’s single file to your chat instead: see AI Kits above.' },
  { id: 'grok', name: 'Grok', steps: ['Open grok.com/connectors.', 'Choose New Connector, then Custom.', 'Paste the address.'] },
  { id: 'claude-code', name: 'Claude Code', steps: ['Run this in a terminal.'], code: `claude mcp add --transport http mbai ${URL_}` },
  { id: 'cursor', name: 'Cursor', steps: ['Add this to ~/.cursor/mcp.json.'], code: `{ "mcpServers": { "mbai": { "url": "${URL_}" } } }` },
  { id: 'other', name: 'Other', steps: ['Look for “MCP server” or “custom connector” in the app’s settings.', 'Paste the address. The type is HTTP (also called Streamable HTTP), with no sign-in.'], note: 'For Gemini CLI: gemini mcp add --transport http mbai ' + URL_ },
];

const Connect: React.FC = () => {
  const [app, setApp] = useState(APPS[0]);
  return (
    <section id="connect" aria-labelledby="connect-title" className="pt-8 mb-8">
      <div className="rounded-2xl bg-[#131a2b] text-white p-6 sm:p-10 grid lg:grid-cols-2 gap-10 min-w-0">
      <div className="min-w-0">
        <h2 id="connect-title" className="text-2xl md:text-3xl font-semibold mb-3" style={{ color: '#fff' }}>Give your AI the whole library</h2>
        <p className="text-white/80 mb-6 max-w-lg">Connect once. Then ask for a job in your own words, and your AI finds the right kit, skill, prompt or guide and follows it.</p>
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <code className="font-mono text-[15px] sm:text-base rounded-md bg-white/10 px-4 py-2.5 break-all">{URL_}</code>
          <span className="text-[#0f201c]"><CopyButton text={URL_} label="Copy address" /></span>
        </div>
        <p className="text-white/80 mb-2">Try asking:</p>
        <ul className="list-none p-0 m-0 space-y-1.5 text-[#ffb71b]">
          <li>“Use MB AI Group to plan a website for my bakery.”</li>
          <li>“Find a skill for cutting my photos to music.”</li>
          <li>“Can people read white text on #FFB71B?”</li>
        </ul>
      </div>
      <div className="min-w-0">
        <div role="group" aria-label="Your AI app" className="flex flex-wrap gap-2 mb-6">
          {APPS.map((a) => (
            <button key={a.id} type="button" aria-pressed={app.id === a.id} onClick={() => setApp(a)}
              className={`min-h-10 px-4 rounded-md text-sm transition-colors ${app.id === a.id ? 'bg-[#ffb71b] text-[#0f201c] font-medium' : 'bg-white/10 hover:bg-white/20'}`}>{a.name}</button>
          ))}
        </div>
        <div aria-live="polite" className="lg:min-h-56">
          <ol className="list-decimal pl-5 m-0 space-y-2">{app.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
          {app.code && (
            <div className="mt-4">
              <pre tabIndex={0} aria-label={`Setup for ${app.name}`} className="whitespace-pre-wrap break-words rounded-lg bg-white/10 p-4 text-[13px] leading-relaxed font-mono mb-3">{app.code}</pre>
              <span className="text-[#0f201c]"><CopyButton key={app.id} text={app.code} /></span>
            </div>
          )}
          {app.note && <p className="mt-4 text-sm text-white/75 break-words">{app.note}</p>}
        </div>
        <p className="mt-6 pt-5 border-t border-white/20 text-sm text-white/75">Free, no account. It can only read the library and do small sums: it cannot see your files or act for you, and we do not store what you ask.</p>
      </div>
    </div>
    </section>
  );
};

export default Connect;
