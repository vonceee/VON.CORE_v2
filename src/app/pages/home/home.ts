import { Component, inject } from '@angular/core';
import { SectionInViewDirective } from '../../shared/directives/section-in-view.directive';
import { ScrollService } from '../../shared/services/scroll.service';

@Component({
  selector: 'app-home',
  imports: [SectionInViewDirective],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private scrollService = inject(ScrollService);

  onSectionChange(sectionId: string) {
    this.scrollService.setActiveSection(sectionId);
  }
}
