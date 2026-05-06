import { useEffect, useRef, useSyncExternalStore } from 'react';
import typebotJson from '../back-redirect/typebot.json';
import type { Typebot } from '../types';
import { Runner } from '../engine/runner';
import { config } from '../config';
import { WhatsAppBar } from '../components/WhatsAppBar';
import { TypingIndicator } from '../components/TypingIndicator';
import { HostBubble, HostImageBubble } from '../components/HostBubble';
import { GuestBubble } from '../components/GuestBubble';
import { AudioBubble } from '../components/AudioBubble';
import { InputArea } from '../components/InputArea';

const typebot = typebotJson as unknown as Typebot;

// Back redirect usa o mesmo tema roxo/pink do upsell1 e a Isis Luz
const HOST_NAME = 'Isis Luz';
const AVATAR_URL = typebot.theme?.chat?.hostAvatar?.url
  ?? 'https://tuachamagemeaa.site/wp-content/uploads/2025/07/Captura-de-Tela-2025-07-23-as-00.27.09.png';

function nowTime(): string {
  const d = new Date();
  return d.getHours().toString().padStart(2, '0') + ':' + d.getMinutes().toString().padStart(2, '0');
}

export default function BackRedirectPage() {
  // Aplica tema roxo (mesmo do upsell1)
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'upsell1');
    return () => document.documentElement.removeAttribute('data-theme');
  }, []);

  const runnerRef = useRef<Runner | null>(null);
  if (!runnerRef.current) {
    runnerRef.current = new Runner(typebot, {}, config.backRedirectCheckoutUrl);
  }
  const runner = runnerRef.current;
  const snapshot = useSyncExternalStore(runner.subscribe, runner.getSnapshot, runner.getSnapshot);

  useEffect(() => { runner.start(); }, []);

  const feedRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = feedRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [snapshot.items.length, snapshot.pendingInput]);

  return (
    <div className="app-shell">
      <WhatsAppBar name={HOST_NAME} avatarUrl={AVATAR_URL} status={snapshot.status} />
      <div className="typebot-container">
        <div className="typebot-chat-view" ref={feedRef}>
          <div className="hoje">HOJE</div>
          {snapshot.items.map((item) => {
            if (item.kind === 'host-text') return <HostBubble key={item.id} nodes={item.richText} vars={snapshot.vars} time={nowTime()} />;
            if (item.kind === 'host-image') return <HostImageBubble key={item.id} url={item.url} time={nowTime()} />;
            if (item.kind === 'host-audio') return <AudioBubble key={item.id} url={item.url} autoplay={item.autoplay} avatarUrl={AVATAR_URL} time={nowTime()} />;
            if (item.kind === 'guest-text') return <GuestBubble key={item.id} text={item.text} time={nowTime()} />;
            if (item.kind === 'typing') return <TypingIndicator key={item.id} />;
            return null;
          })}
          {snapshot.pendingInput?.kind === 'choice' && (
            <InputArea pending={snapshot.pendingInput} onRespond={(v) => runner.respond(v)} />
          )}
        </div>
        {snapshot.pendingInput?.kind === 'text' && (
          <InputArea pending={snapshot.pendingInput} onRespond={(v) => runner.respond(v)} />
        )}
      </div>
    </div>
  );
}
