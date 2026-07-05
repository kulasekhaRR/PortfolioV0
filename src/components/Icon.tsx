import {
  Code2,
  PenTool,
  Smartphone,
  Layout,
  TrendingUp,
  Server,
  Wrench,
  Zap,
  BadgeCheck,
  Clock,
  HeartHandshake,
  Target,
  Eye,
  Heart,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  Code2,
  PenTool,
  Smartphone,
  Layout,
  TrendingUp,
  Server,
  Wrench,
  Zap,
  BadgeCheck,
  Clock,
  HeartHandshake,
  Target,
  Eye,
  Heart,
};

export default function Icon({
  name,
  className,
  size = 22,
}: {
  name: string;
  className?: string;
  size?: number;
}) {
  const Cmp = map[name] ?? Code2;
  return <Cmp className={className} size={size} aria-hidden />;
}
