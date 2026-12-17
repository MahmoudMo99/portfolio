import {
  computed,
  DestroyRef,
  DOCUMENT,
  inject,
  Injectable,
  signal,
} from '@angular/core';

import { ResolvedTheme, ThemeMode } from '../models/theme.model';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  private readonly storageKey = 'portfolio-theme';

  private readonly browserWindow = this.document.defaultView;

  private readonly systemQuery = this.browserWindow?.matchMedia(
    '(prefers-color-scheme: dark)',
  );

  private readonly preference = signal<ThemeMode>(this.readPreference());

  private readonly systemTheme = signal<ResolvedTheme>(
    this.systemQuery?.matches ? 'dark' : 'light',
  );

  readonly mode = this.preference.asReadonly();

  readonly resolvedTheme = computed<ResolvedTheme>(() =>
    this.mode() === 'system'
      ? this.systemTheme()
      : (this.mode() as ResolvedTheme),
  );

  readonly isDark = computed(() => this.resolvedTheme() === 'dark');

  constructor() {
    const listener = (event: MediaQueryListEvent): void => {
      this.systemTheme.set(event.matches ? 'dark' : 'light');
      this.applyTheme();
    };

    this.systemQuery?.addEventListener('change', listener);

    this.destroyRef.onDestroy(() => {
      this.systemQuery?.removeEventListener('change', listener);
    });
  }

  initialize(): void {
    this.applyTheme();
  }

  setTheme(mode: ThemeMode): void {
    this.preference.set(mode);
    this.applyTheme();

    try {
      this.browserWindow?.localStorage.setItem(this.storageKey, mode);
    } catch {}
  }

  toggleTheme(): void {
    this.setTheme(this.isDark() ? 'light' : 'dark');
  }

  private readPreference(): ThemeMode {
    try {
      const mode = this.browserWindow?.localStorage.getItem(this.storageKey);

      return mode === 'light' || mode === 'dark' || mode === 'system'
        ? mode
        : 'system';
    } catch {
      return 'system';
    }
  }

  private applyTheme(): void {
    const theme = this.resolvedTheme();
    const root = this.document.documentElement;

    root.dataset['theme'] = theme;
    root.style.colorScheme = theme;

    this.document
      .querySelector<HTMLMetaElement>('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#101b19' : '#f7f8f5');
  }
}
