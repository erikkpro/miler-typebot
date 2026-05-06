import { Check } from './Check';

type Props = { text: string; time: string };

export function GuestBubble({ text, time }: Props) {
  return (
    <div className="typebot-guest-bubble">
      <div className="bubble-text">
        <span>{text}</span>
        <span className="hora2">{time}</span>
        <Check />
      </div>
    </div>
  );
}
