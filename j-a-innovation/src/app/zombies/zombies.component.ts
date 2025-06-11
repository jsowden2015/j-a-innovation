import { Component, ViewChild, ElementRef, AfterViewInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-zombies',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    RouterModule
  ],
  templateUrl: './zombies.component.html',
  styleUrls: ['./zombies.component.scss']
})
export class ZombiesComponent implements AfterViewInit {
  @ViewChild('mapsContainer') mapsContainer!: ElementRef;

  @HostListener('wheel', ['$event'])
  onWheel(event: WheelEvent) {
    if (this.mapsContainer && this.mapsContainer.nativeElement) {
      event.preventDefault();
      this.mapsContainer.nativeElement.scrollLeft += event.deltaY * 2.5;
    }
  }

  scrollLeft() {
    const container = this.mapsContainer.nativeElement;
    container.scrollBy({ left: -window.innerWidth / 2, behavior: 'smooth' });
  }

  scrollRight() {
    const container = this.mapsContainer.nativeElement;
    container.scrollBy({ left: window.innerWidth / 2, behavior: 'smooth' });
  }

  ngAfterViewInit() {
    // Any initialization code if needed
  }
} 