import type { ComponentType } from 'react';
import type { SectionId } from '../data/sections';
import { HomeSection } from './HomeSection';
import { SituationSection } from './SituationSection';
import { IntroductionSection } from './IntroductionSection';
import { NeedSection } from './NeedSection';
import { ExternalSection } from './ExternalSection';
import { FeasibilitySection } from './FeasibilitySection';
import { InternalSection } from './InternalSection';
import { FastSection } from './FastSection';
import { SadtSection } from './SadtSection';
import { ChainSection } from './ChainSection';
import { ComponentsSection } from './ComponentsSection';
import { OperationSection } from './OperationSection';
import { SimulationSection } from './SimulationSection';
import { ConclusionSection } from './ConclusionSection';
import { TeamSection } from './TeamSection';

export const sectionComponents: Record<SectionId, ComponentType> = {
  home: HomeSection,
  situation: SituationSection,
  introduction: IntroductionSection,
  need: NeedSection,
  external: ExternalSection,
  feasibility: FeasibilitySection,
  internal: InternalSection,
  fast: FastSection,
  sadt: SadtSection,
  chain: ChainSection,
  components: ComponentsSection,
  operation: OperationSection,
  simulation: SimulationSection,
  conclusion: ConclusionSection,
  team: TeamSection,
};
