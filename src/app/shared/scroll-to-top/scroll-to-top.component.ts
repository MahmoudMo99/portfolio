import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  HostListener,
  signal,
} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-scroll-to-top',
  imports: [TranslatePipe],
  templateUrl: './scroll-to-top.component.html',
  styleUrl: './scroll-to-top.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScrollToTopComponent {
  readonly isVisible = signal(false);

  private scrollFramePending = false;

  constructor() {
    afterNextRender(() => {
      this.updateVisibility();
    });
  }

  @HostListener('window:scroll')
  onScroll(): void {
    if (this.scrollFramePending) {
      return;
    }

    this.scrollFramePending = true;

    requestAnimationFrame(() => {
      this.updateVisibility();
      this.scrollFramePending = false;
    });
  }

  scrollToTop(): void {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }

  private updateVisibility(): void {
    const nextValue = window.scrollY > 600;

    if (this.isVisible() !== nextValue) {
      this.isVisible.set(nextValue);
    }
  }
}
