import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './header.html',
  styles: [],
})
export class Header {
  isLangMenuOpen = false;
  currentLang = 'ENG';

  languages = [
    { code: 'KOR', label: 'Korean' },
    { code: 'JPN', label: 'Japanese' },
    { code: 'ENG', label: 'English' },
    { code: 'RUS', label: 'Russian' },
    { code: 'PH', label: 'Philippines' },
  ];

  toggleLangMenu() {
    this.isLangMenuOpen = !this.isLangMenuOpen;
  }

  setLang(code: string) {
    this.currentLang = code;
    this.isLangMenuOpen = false;
  }
}
