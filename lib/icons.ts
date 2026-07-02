import {
  Code2,
  BarChart3,
  Database,
  Wrench,
  Users,
  Boxes,
  ShieldCheck,
  TrendingUp,
  Coffee,
  Brain,
  Globe,
  Trophy,
  Medal,
  LineChart,
  Terminal,
  MessagesSquare,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

/**
 * Maps icon names stored in data to actual Lucide components.
 */
export const iconMap: Record<string, LucideIcon> = {
  Code2,
  BarChart3,
  Database,
  Wrench,
  Users,
  Boxes,
  ShieldCheck,
  TrendingUp,
  Coffee,
  Brain,
  Globe,
  Trophy,
  Medal,
  LineChart,
  Terminal,
  MessagesSquare,
  Sparkles,
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? Code2;
}
