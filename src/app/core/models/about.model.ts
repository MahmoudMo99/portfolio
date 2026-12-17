import { LocalizedText } from './localized-text.model';

export interface AboutStory {
  readonly title: LocalizedText;
  readonly paragraphs: readonly LocalizedText[];
}

export interface EngineeringPrinciple {
  readonly id: string;
  readonly title: LocalizedText;
}

export interface EducationItem {
  readonly id: string;
  readonly date: LocalizedText;
  readonly title: LocalizedText;
  readonly details: readonly LocalizedText[];
}

export interface AboutData {
  readonly story: AboutStory;
  readonly principles: readonly EngineeringPrinciple[];
  readonly education: readonly EducationItem[];
}
