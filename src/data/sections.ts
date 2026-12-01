import {
  BookOpen,
  Box,
  CheckCircle2,
  CircuitBoard,
  DoorOpen,
  FlaskConical,
  Gauge,
  GitBranch,
  Home,
  Layers,
  PlayCircle,
  Target,
  Users,
  Workflow,
  Network,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export const sectionIds = [
  'home',
  'situation',
  'introduction',
  'need',
  'external',
  'feasibility',
  'internal',
  'fast',
  'sadt',
  'chain',
  'components',
  'operation',
  'simulation',
  'conclusion',
  'team',
] as const;

export type SectionId = (typeof sectionIds)[number];

export interface SectionDefinition {
  id: SectionId;
  number: number;
  icon: LucideIcon;
}

export const sections: SectionDefinition[] = [
  { id: 'home', number: 1, icon: Home },
  { id: 'situation', number: 2, icon: DoorOpen },
  { id: 'introduction', number: 3, icon: BookOpen },
  { id: 'need', number: 4, icon: Target },
  { id: 'external', number: 5, icon: Network },
  { id: 'feasibility', number: 6, icon: Gauge },
  { id: 'internal', number: 7, icon: Layers },
  { id: 'fast', number: 8, icon: GitBranch },
  { id: 'sadt', number: 9, icon: Box },
  { id: 'chain', number: 10, icon: Workflow },
  { id: 'components', number: 11, icon: CircuitBoard },
  { id: 'operation', number: 12, icon: PlayCircle },
  { id: 'simulation', number: 13, icon: FlaskConical },
  { id: 'conclusion', number: 14, icon: CheckCircle2 },
  { id: 'team', number: 15, icon: Users },
];

export const sectionIndexById = new Map<SectionId, number>(
  sections.map((section, index) => [section.id, index]),
);

export function isSectionId(value: string): value is SectionId {
  return (sectionIds as readonly string[]).includes(value);
}

export function getSection(id: SectionId): SectionDefinition {
  return sections[sectionIndexById.get(id) ?? 0];
}

export function sectionNumber(id: SectionId): string {
  return String(getSection(id).number).padStart(2, '0');
}

export const internalAnalysisTargets: SectionId[] = [
  'internal',
  'components',
  'fast',
  'sadt',
  'chain',
];
