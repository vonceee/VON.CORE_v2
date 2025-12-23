import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollService } from '../../shared/services/scroll.service';

@Component({
  selector: 'app-sub-header',
  imports: [CommonModule],
  templateUrl: './sub-header.html',
  styleUrl: './sub-header.css',
})
export class SubHeader {
  public scrollService = inject(ScrollService);

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
