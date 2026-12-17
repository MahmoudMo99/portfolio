import { LocalizedText } from './localized-text.model';

export interface PortfolioProject {
  readonly id: string;
  readonly title: LocalizedText;
  readonly category: LocalizedText;
  readonly description: LocalizedText;
  readonly image: string;
  readonly skills: readonly string[];
  readonly github?: string;
  readonly live?: string;
  readonly video?: string;
}
