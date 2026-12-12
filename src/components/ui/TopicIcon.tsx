import { Activity, Baby, Brain, Bug, HeartPulse, PersonStanding, Ribbon, Sigma, Smile, Syringe, type LucideIcon } from 'lucide-react';

const MAP: Record<string, LucideIcon> = { Activity, Baby, Brain, Bug, HeartPulse, PersonStanding, Ribbon, Sigma, Smile, Syringe };

export function TopicIcon({ name, className, style }: { name: string; className?: string; style?: React.CSSProperties }) {
  const I = MAP[name] ?? Activity;
  return <I className={className} style={style} aria-hidden />;
}
