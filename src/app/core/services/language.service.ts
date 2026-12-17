import { computed, DOCUMENT, inject, Injectable, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';

import { Direction, Language } from '../models/language.model';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly translate = inject(TranslateService);

  private readonly storageKey = 'portfolio-language';

  private readonly browserWindow = this.document.defaultView;

  private readonly activeLanguage = signal<Language>(this.readPreference());

  private readonly changing = signal(false);

  readonly language = this.activeLanguage.asReadonly();

  readonly isChanging = this.changing.asReadonly();

  readonly isArabic = computed(() => this.language() === 'ar');

  readonly direction = computed<Direction>(() =>
    this.isArabic() ? 'rtl' : 'ltr',
  );

  async initialize(): Promise<void> {
    this.translate.addLangs(['en', 'ar']);

    try {
      await this.loadLanguage(this.language());
    } catch {
      await this.loadLanguage('en');
    }
  }

  async setLanguage(language: Language): Promise<void> {
    if (language === this.language() || this.isChanging()) {
      return;
    }

    this.changing.set(true);

    try {
      await this.loadLanguage(language);
    } catch (error) {
      console.error('Failed to load language:', error);
    } finally {
      this.changing.set(false);
    }
  }

  toggleLanguage(): void {
    void this.setLanguage(this.isArabic() ? 'en' : 'ar');
  }

  private async loadLanguage(language: Language): Promise<void> {
    await firstValueFrom(this.translate.use(language));

    this.activeLanguage.set(language);

    const root = this.document.documentElement;

    root.lang = language;
    root.dir = language === 'ar' ? 'rtl' : 'ltr';

    this.savePreference(language);
  }

  private readPreference(): Language {
    try {
      return this.browserWindow?.localStorage.getItem(this.storageKey) === 'ar'
        ? 'ar'
        : 'en';
    } catch {
      return 'en';
    }
  }

  private savePreference(language: Language): void {
    try {
      this.browserWindow?.localStorage.setItem(this.storageKey, language);
    } catch {}
  }
}
