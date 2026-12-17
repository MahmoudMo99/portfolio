import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  DOCUMENT,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import {
  LucideCheck,
  LucideChevronDown,
  LucideChevronRight,
  LucideDownload,
  LucideMenu,
  LucideMonitor,
  LucideMoon,
  LucideSun,
  LucideX,
} from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';

import { NAVIGATION } from '../../core/constants/navigation.data';
import { ThemeMode } from '../../core/models/theme.model';
import { LanguageService } from '../../core/services/language.service';
import { ThemeService } from '../../core/services/theme.service';
@Component({
  selector: 'app-header',
  imports: [
    TranslatePipe,
    LucideSun,
    LucideMoon,
    LucideMonitor,
    LucideChevronDown,
    LucideChevronRight,
    LucideCheck,
    LucideDownload,
    LucideMenu,
    LucideX,
  ],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:scroll)': 'scheduleScrollUpdate()',
    '(window:resize)': 'onResize()',
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'onEscape($event)',
  },
})
export class Header {
  protected readonly themeService = inject(ThemeService);
  protected readonly languageService = inject(LanguageService);

  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly browserWindow = this.document.defaultView;

  private readonly headerElement =
    viewChild<ElementRef<HTMLElement>>('headerElement');

  private readonly mainNavigation =
    viewChild<ElementRef<HTMLElement>>('mainNavigation');

  private readonly menuButton =
    viewChild<ElementRef<HTMLButtonElement>>('menuButton');

  private readonly themeControl =
    viewChild<ElementRef<HTMLElement>>('themeControl');

  private readonly themeButton =
    viewChild<ElementRef<HTMLButtonElement>>('themeButton');

  protected readonly navigation = NAVIGATION;

  protected readonly themeModes: readonly ThemeMode[] = [
    'light',
    'dark',
    'system',
  ];

  protected readonly activeSection = signal<string>('home');
  protected readonly isScrolled = signal(false);
  protected readonly isCompact = signal(false);
  protected readonly mobileMenuOpen = signal(false);
  protected readonly themeMenuOpen = signal(false);

  private frameId: number | null = null;

  constructor() {
    afterNextRender(() => this.onResize());

    this.destroyRef.onDestroy(() => {
      if (this.frameId !== null) {
        this.browserWindow?.cancelAnimationFrame(this.frameId);
      }
    });
  }

  protected scheduleScrollUpdate(): void {
    if (!this.browserWindow || this.frameId !== null) {
      return;
    }

    this.frameId = this.browserWindow.requestAnimationFrame(() => {
      this.frameId = null;
      this.updateScrollState();
    });
  }

  protected onResize(): void {
    const compact =
      this.browserWindow?.matchMedia('(max-width: 1200px)').matches ?? false;

    this.isCompact.set(compact);

    if (!compact) {
      this.closeMobileMenu();
    }

    this.scheduleScrollUpdate();
  }

  protected navigateTo(sectionId: string): void {
    this.activeSection.set(sectionId);

    if (this.mobileMenuOpen()) {
      this.menuButton()?.nativeElement.focus({ preventScroll: true });
    }

    this.closeMobileMenu();
    this.closeThemeMenu();
  }

  protected toggleMobileMenu(): void {
    this.closeThemeMenu();
    this.mobileMenuOpen.update((open) => !open);

    if (this.mobileMenuOpen()) {
      this.browserWindow?.requestAnimationFrame(() => {
        if (this.mobileMenuOpen()) {
          this.mainNavigation()
            ?.nativeElement.querySelector<HTMLElement>('a')
            ?.focus({ preventScroll: true });
        }
      });
    }
  }

  protected closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  protected toggleThemeMenu(): void {
    this.closeMobileMenu();
    this.themeMenuOpen.update((open) => !open);
  }

  protected closeThemeMenu(): void {
    this.themeMenuOpen.set(false);
  }

  protected changeTheme(mode: ThemeMode): void {
    this.themeService.setTheme(mode);
    this.themeButton()?.nativeElement.focus({ preventScroll: true });
    this.closeThemeMenu();
  }

  protected toggleLanguage(): void {
    this.languageService.toggleLanguage();
    this.closeMobileMenu();
    this.closeThemeMenu();
  }

  protected onDocumentClick(event: Event): void {
    const target = event.target;

    if (!(target instanceof Node)) {
      return;
    }

    if (
      this.themeMenuOpen() &&
      !this.themeControl()?.nativeElement.contains(target)
    ) {
      this.closeThemeMenu();
    }

    if (this.mobileMenuOpen()) {
      const insideNavigation =
        this.mainNavigation()?.nativeElement.contains(target);

      const insideButton = this.menuButton()?.nativeElement.contains(target);

      if (!insideNavigation && !insideButton) {
        this.closeMobileMenu();
      }
    }
  }

  protected onEscape(event: Event): void {
    if (this.themeMenuOpen()) {
      event.preventDefault();
      this.themeButton()?.nativeElement.focus({ preventScroll: true });
      this.closeThemeMenu();
      return;
    }

    if (this.mobileMenuOpen()) {
      event.preventDefault();
      this.menuButton()?.nativeElement.focus({ preventScroll: true });
      this.closeMobileMenu();
    }
  }

  protected onThemeFocusOut(event: FocusEvent): void {
    const target = event.relatedTarget;

    if (
      target instanceof Node &&
      !this.themeControl()?.nativeElement.contains(target)
    ) {
      this.closeThemeMenu();
    }
  }

  private updateScrollState(): void {
    const window = this.browserWindow;

    if (!window) {
      return;
    }

    this.isScrolled.set(window.scrollY > 10);

    const scrollHeight = this.document.documentElement.scrollHeight;

    const reachedBottom =
      scrollHeight > window.innerHeight &&
      window.scrollY + window.innerHeight >= scrollHeight - 4;

    if (reachedBottom) {
      this.activeSection.set('contact');
      return;
    }

    const activationPoint =
      (this.headerElement()?.nativeElement.offsetHeight ?? 72) + 32;

    let currentSection = 'home';

    for (const item of this.navigation) {
      const section = this.document.getElementById(item.id);

      if (section && section.getBoundingClientRect().top <= activationPoint) {
        currentSection = item.id;
      }
    }

    this.activeSection.set(currentSection);
  }
}
