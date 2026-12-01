import type { ComponentType } from 'react';
import type { SectionId } from '../data/sections';
import { CoverSlide } from './slides/CoverSlide';
import {
  IntroductionAccessSlide,
  IntroductionDefinitionSlide,
  SituationLimitsSlide,
  SituationProblemsSlide,
  SituationScenarioSlide,
} from './slides/ContextSlides';
import {
  NeedCaptureSlide,
  NeedStatementSlide,
  NeedValidationSlide,
} from './slides/NeedSlides';
import {
  ExternalConstraintsSlide,
  ExternalEnvironmentSlide,
  ExternalFunctionsSlide,
  ExternalRequirementsSlide,
} from './slides/ExternalSlides';
import {
  FeasibilityAxesSlide,
  FeasibilityStepsSlide,
} from './slides/FeasibilitySlides';
import {
  InternalFunctionsSlide,
  InternalStepsSlide,
} from './slides/InternalSlides';
import { FastDiagramSlide, FastReadingSlide } from './slides/FastSlides';
import {
  SadtDiagramSlide,
  SadtDistinctionSlide,
} from './slides/SadtSlides';
import {
  ChainExplanationSlide,
  ChainOverviewSlide,
} from './slides/ChainSlides';
import {
  ComponentsMainSlide,
  ComponentsOtherSlide,
} from './slides/ComponentsSlides';
import {
  OperationDemoSlide,
  OperationStepsSlide,
} from './slides/OperationSlides';
import {
  SimulationCircuitSlide,
  SimulationCodeSlide,
  SimulationProteusSlide,
  SimulationResultsSlide,
} from './slides/SimulationSlides';
import {
  ConclusionOverviewSlide,
  ConclusionPerspectivesSlide,
  ConclusionSkillsSlide,
} from './slides/ConclusionSlides';
import { TeamSlide } from './slides/TeamSlide';

export interface SlideDefinition {
  id: string;
  sectionId: SectionId;
  Component: ComponentType;
}

export const slides: SlideDefinition[] = [
  { id: 'cover', sectionId: 'home', Component: CoverSlide },
  { id: 'situation-scenario', sectionId: 'situation', Component: SituationScenarioSlide },
  { id: 'situation-problems', sectionId: 'situation', Component: SituationProblemsSlide },
  { id: 'situation-limits', sectionId: 'situation', Component: SituationLimitsSlide },
  { id: 'introduction-definition', sectionId: 'introduction', Component: IntroductionDefinitionSlide },
  { id: 'introduction-access', sectionId: 'introduction', Component: IntroductionAccessSlide },
  { id: 'need-capture', sectionId: 'need', Component: NeedCaptureSlide },
  { id: 'need-statement', sectionId: 'need', Component: NeedStatementSlide },
  { id: 'need-validation', sectionId: 'need', Component: NeedValidationSlide },
  { id: 'external-environment', sectionId: 'external', Component: ExternalEnvironmentSlide },
  { id: 'external-functions', sectionId: 'external', Component: ExternalFunctionsSlide },
  { id: 'external-constraints', sectionId: 'external', Component: ExternalConstraintsSlide },
  { id: 'external-requirements', sectionId: 'external', Component: ExternalRequirementsSlide },
  { id: 'feasibility-steps', sectionId: 'feasibility', Component: FeasibilityStepsSlide },
  { id: 'feasibility-axes', sectionId: 'feasibility', Component: FeasibilityAxesSlide },
  { id: 'internal-functions', sectionId: 'internal', Component: InternalFunctionsSlide },
  { id: 'internal-steps', sectionId: 'internal', Component: InternalStepsSlide },
  { id: 'fast-diagram', sectionId: 'fast', Component: FastDiagramSlide },
  { id: 'fast-reading', sectionId: 'fast', Component: FastReadingSlide },
  { id: 'sadt-diagram', sectionId: 'sadt', Component: SadtDiagramSlide },
  { id: 'sadt-distinction', sectionId: 'sadt', Component: SadtDistinctionSlide },
  { id: 'chain-overview', sectionId: 'chain', Component: ChainOverviewSlide },
  { id: 'chain-explanation', sectionId: 'chain', Component: ChainExplanationSlide },
  { id: 'components-main', sectionId: 'components', Component: ComponentsMainSlide },
  { id: 'components-other', sectionId: 'components', Component: ComponentsOtherSlide },
  { id: 'operation-steps', sectionId: 'operation', Component: OperationStepsSlide },
  { id: 'operation-demo', sectionId: 'operation', Component: OperationDemoSlide },
  { id: 'simulation-proteus', sectionId: 'simulation', Component: SimulationProteusSlide },
  { id: 'simulation-circuit', sectionId: 'simulation', Component: SimulationCircuitSlide },
  { id: 'simulation-code', sectionId: 'simulation', Component: SimulationCodeSlide },
  { id: 'simulation-results', sectionId: 'simulation', Component: SimulationResultsSlide },
  { id: 'conclusion-overview', sectionId: 'conclusion', Component: ConclusionOverviewSlide },
  { id: 'conclusion-skills', sectionId: 'conclusion', Component: ConclusionSkillsSlide },
  { id: 'conclusion-perspectives', sectionId: 'conclusion', Component: ConclusionPerspectivesSlide },
  { id: 'team', sectionId: 'team', Component: TeamSlide },
];

export function firstSlideIndex(sectionId: SectionId): number {
  const index = slides.findIndex((slide) => slide.sectionId === sectionId);
  return index === -1 ? 0 : index;
}
