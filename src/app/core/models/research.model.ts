import { LocalizedText } from './localized-text.model';

export interface ResearchData {
  readonly title: LocalizedText;
  readonly description: LocalizedText;
  readonly topics: readonly LocalizedText[];
  readonly website: string;
  readonly journal: string;
  readonly github: string;
}
