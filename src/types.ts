/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type LabId = 'anthropic' | 'openai' | 'deepmind' | 'deepseek';

export type EntityCategory = 'model' | 'agent' | 'tool';

export type AccessType = 'open_source' | 'public_free' | 'api_cloud';

export interface LabMeta {
  id: LabId;
  name: string;
  shortName: string;
  tagline: string;
  color: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
  hubCoords: { x: number; y: number };
  docsUrl: string;
}

export interface InstructionStep {
  title: string;
  detail: string;
  command?: string;
}

export interface AIEntity {
  id: string;
  name: string;
  lab: LabId;
  category: EntityCategory;
  accessType: AccessType;
  licenseOrTier: string;
  contextWindow: string;
  inputCostPer1M: number | null; // USD per 1M input tokens (null if local/free tool)
  outputCostPer1M: number | null; // USD per 1M output tokens
  autonomyRating: number; // 1-5 scale (agentic / reasoning / utility impact)
  coordinates: { x: number; y: number }; // 0-100 relative SVG coordinates (x: openness/developer access, y: agentic/reasoning depth)
  summary: string;
  highlights: string[];
  quickStartCommand: string;
  officialUrl: string;
  playbookId?: string;
  usageSteps: InstructionStep[];
}

export interface PlaybookGuide {
  id: string;
  index: number;
  lab: LabId;
  toolName: string;
  title: string;
  focus: string;
  license: string;
  tag: 'cli' | 'sdk' | 'local' | 'protocol' | 'cloud_agent';
  description: string;
  prerequisites: string[];
  installCommand: string;
  runCommand: string;
  steps: {
    text: string;
    code?: string;
  }[];
  linkedEntityId: string;
  officialUrl: string;
}

export interface LabCostProfile {
  lab: LabId;
  flagshipModel: string;
  efficientModel: string;
  flagshipInputUsd: number;
  flagshipOutputUsd: number;
  efficientInputUsd: number;
  efficientOutputUsd: number;
  cacheDiscount: string;
  contextMax: string;
  bestFor: string;
}

export interface SetupChecklistItem {
  id: string;
  name: string;
  category: 'keys' | 'cli' | 'local' | 'security';
  description: string;
  commandHint?: string;
}
