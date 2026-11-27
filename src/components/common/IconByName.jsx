import {
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  CalendarCheck,
  Compass,
  Cpu,
  Factory,
  GraduationCap,
  HardHat,
  HeartHandshake,
  Layers,
  ShieldCheck,
  Stethoscope,
  Store,
  TrendingDown,
  Users,
  Utensils,
} from 'lucide-react';

const ICON_MAP = {
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  CalendarCheck,
  Compass,
  Cpu,
  Factory,
  GraduationCap,
  HardHat,
  HeartHandshake,
  Layers,
  ShieldCheck,
  Stethoscope,
  Store,
  TrendingDown,
  Users,
  Utensils,
};

export function IconByName({ name, className = 'w-5 h-5' }) {
  const Icon = ICON_MAP[name] || Compass;
  return <Icon className={className} aria-hidden="true" />;
}
