import { LocalizedText } from './localized-text.model';

export interface WorkExperience {
  readonly id: string;
  readonly title: LocalizedText;
  readonly organization: LocalizedText;
  readonly date: LocalizedText;
  readonly type: LocalizedText;
  readonly descriptions: readonly LocalizedText[];
  readonly current?: boolean;
  readonly reviewLink?: string;
}
