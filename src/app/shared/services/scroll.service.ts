import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ScrollService {
  activeSection = signal<string>('Hero');
  showMainHeader = signal<boolean>(true);

  private lastScrollTop = 0;
  private readonly headerHeight = 64; // Approx 4rem (h-16)

  constructor() {
    // We will attach the listener in the layout or via a directive,
    // but for simplicity, we can expose a method to call on scroll.
  }

  handleScroll(scrollTop: number) {
    if (scrollTop < 0) {
      scrollTop = 0;
    }

    // Handle Header Visibility
    const diff = Math.abs(scrollTop - this.lastScrollTop);

    if (scrollTop <= this.headerHeight) {
      // Always show at top
      this.showMainHeader.set(true);
    } else if (diff > 5) {
      // Only update if scrolled significantly to avoid jitter
      const isScrollingDown = scrollTop > this.lastScrollTop;
      this.showMainHeader.set(!isScrollingDown);
    }

    this.lastScrollTop = scrollTop;
  }

  setActiveSection(section: string) {
    this.activeSection.set(section);
  }
}
