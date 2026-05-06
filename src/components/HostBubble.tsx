import type { RichTextNode } from '../types';
import type { VarsMap } from '../engine/variables';
import { RichText } from './RichText';
import { Check } from './Check';

type Props = { nodes: RichTextNode[]; vars: VarsMap; time: string };

export function HostBubble({ nodes, vars, time }: Props) {
  return (
    <div className="typebot-host-bubble items-start">
      <div className="bubble-text">
        <RichText nodes={nodes} vars={vars} />
        <span className="hora">{time}</span>
      </div>
    </div>
  );
}

export function HostImageBubble({ url, time }: { url: string; time: string }) {
  return (
    <div className="typebot-host-bubble items-start">
      <div className="bubble-media">
        <img src={url} alt="" />
        <span className="hora">{time}</span>
      </div>
    </div>
  );
}
