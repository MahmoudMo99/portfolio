import { Language } from './language.model';
import { LocalizedText } from './localized-text.model';

export interface Testimonial {
  readonly id: string;
  readonly quote: string;
  readonly language: Language;
  readonly client: LocalizedText;
  readonly project: LocalizedText;
  readonly platform: string;
  readonly rating: 1 | 2 | 3 | 4 | 5;
  readonly reviewLink: string;
}
