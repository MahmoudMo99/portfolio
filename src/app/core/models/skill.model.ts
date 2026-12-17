import { LocalizedText } from './localized-text.model';

export type SkillCategoryId =
  | 'angular'
  | 'frontend'
  | 'interactive'
  | 'backend'
  | 'engineering'
  | 'ai';

export interface SkillCategory {
  readonly id: SkillCategoryId;
  readonly title: LocalizedText;
  readonly items: readonly string[];
  readonly primary?: boolean;
}
