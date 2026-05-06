import { useEffect, useRef, useSyncExternalStore } from 'react';
import upsellTypebotJson from '../upsell2/typebot.json';
import type { Typebot } from '../types';
import { Runner } from '../engine/runner';
import { config } from '../config';
import { WhatsAppBar } from '../components/WhatsAppBar';
import { TypingIndicator } from '../components/TypingIndicator';
import { HostBubble, HostImageBubble } from '../components/HostBubble';
import { GuestBubble } from '../components/GuestBubble';
import { AudioBubble } from '../components/AudioBubble';
import { InputArea } from '../components/InputArea';

const upsellTypebot = upsellTypebotJson as unknown as Typebot;

// Upsell 2 usa a personagem Mestre Serena
const HOST_NAME = 'Mestre Serena';
const AVATAR_URL = upsellTypebot.theme?.chat?.hostAvatar?.url
  ?? 'https://tuachamagemeaa.site/wp-content/uploads/2024/09/serena.jpg';
const BG_URL = upsellTypebot.theme?.general?.background?.content;

function nowTime(): string {
  const d = new Date();
  return d.getHours().toString().padStart(2, '0') + ':' + d.getMinutes().toString().padStart(2, '0');
}

export default function Upsell2Page() {
  const runnerRef = useRef<Runner | null>(null);
  if (!runnerRef.current) {
    runnerRef.current = new Runner(upsellTypebot, {}, config.upsell2CheckoutUrl);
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
      <div
        className="typebot-container"
        style={BG_URL ? { backgroundImage: `url("${BG_URL}")`, backgroundRepeat: 'repeat-x' } : undefined}
      >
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
