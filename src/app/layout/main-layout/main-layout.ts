import { Component, HostListener, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../header/header';
import { SubHeader } from '../sub-header/sub-header';
import { Footer } from '../footer/footer';
import { ScrollService } from '../../shared/services/scroll.service';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, Header, SubHeader, Footer],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout {
  public scrollService = inject(ScrollService);

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.scrollService.handleScroll(window.scrollY);
  }
}
