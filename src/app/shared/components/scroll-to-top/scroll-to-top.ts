import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  DOCUMENT,
  inject,
  signal,
} from '@angular/core';
import { LucideArrowUp } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-scroll-to-top',
  imports: [TranslatePipe, LucideArrowUp],
  templateUrl: './scroll-to-top.html',
  styleUrl: './scroll-to-top.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:scroll)': 'onScroll()',
  },
})
export class ScrollToTop {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly browserWindow = this.document.defaultView;

  private readonly visibilityThreshold = 600;

  private frameId: number | null = null;

  protected readonly isVisible = signal(false);

  constructor() {
    afterNextRender(() => this.updateVisibility());

    this.destroyRef.onDestroy(() => {
      if (this.frameId !== null) {
        this.browserWindow?.cancelAnimationFrame(this.frameId);
      }
    });
  }

  protected onScroll(): void {
    if (!this.browserWindow || this.frameId !== null) {
      return;
    }

    this.frameId = this.browserWindow.requestAnimationFrame(() => {
      this.frameId = null;
      this.updateVisibility();
    });
  }

  protected scrollToTop(): void {
    if (!this.browserWindow) {
      return;
    }

    const reducedMotion = this.browserWindow.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    this.document.getElementById('hero-title')?.focus({ preventScroll: true });

    this.browserWindow.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'instant' : 'smooth',
    });
  }

  private updateVisibility(): void {
    this.isVisible.set(
      (this.browserWindow?.scrollY ?? 0) > this.visibilityThreshold,
    );
  }
}
