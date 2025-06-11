import { Component, ElementRef, ViewChild, AfterViewInit, QueryList, ViewChildren } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import gsap from 'gsap';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.scss']
})
export class LandingPageComponent implements AfterViewInit {
  @ViewChild('title') title!: ElementRef;
  @ViewChild('subtitle') subtitle!: ElementRef;
  @ViewChildren('gameCard') gameCards!: QueryList<ElementRef>;

  games = [
    {
      title: 'Black Ops 4',
      route: '/zombies',
      class: 'blackops4',
      description: 'Dive into the ultimate zombie survival experience with intense multiplayer action'
    },
    {
      title: 'WARFRAME',
      route: '',
      class: 'warframe',
      description: 'Become a space ninja in this fast-paced, free-to-play cooperative action game'
    },
    {
      title: 'Black Ops 3',
      route: '',
      class: 'blackops3',
      description: 'Experience the future of combat with advanced weaponry and cybernetic enhancements'
    },
    {
      title: 'Helldivers 2',
      route: '',
      class: 'helldivers',
      description: 'Fight for Super Earth in this intense top-down cooperative shooter'
    }
  ];

  ngAfterViewInit() {
    this.gameCards.changes.subscribe(() => {
      this.animateIntro();
    });
    // Also run once in case cards are already present
    if (this.gameCards.length) {
      this.animateIntro();
    }
  }

  private animateIntro() {
    // Set initial states
    gsap.set([this.title.nativeElement, this.subtitle.nativeElement], {
      opacity: 0,
      y: 30,
      force3D: true
    });

    gsap.set(this.gameCards.map(card => card.nativeElement), {
      opacity: 0,
      y: 50,
      scale: 0.95,
      force3D: true
    });

    // Create timeline with better performance settings
    const tl = gsap.timeline({
      defaults: {
        ease: 'power2.out',
        force3D: true
      }
    });

    // Animate title and subtitle with optimized timing
    tl.to(this.title.nativeElement, {
      opacity: 1,
      y: 0,
      duration: 1,
      clearProps: 'transform'
    })
    .to(this.subtitle.nativeElement, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      clearProps: 'transform'
    }, '-=0.6')
    .to(this.gameCards.map(card => card.nativeElement), {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      stagger: {
        amount: 0.6,
        from: "random"
      },
      clearProps: 'transform'
    }, '-=0.4');
  }

  onCardHover(card: HTMLDivElement) {
    gsap.to(card, {
      y: -8,
      scale: 1.015,
      duration: 0.15,
      ease: 'power1.out',
      force3D: true,
      overwrite: true,
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)'
    });
  }

  onCardLeave(card: HTMLDivElement) {
    gsap.to(card, {
      y: 0,
      scale: 1,
      duration: 0.15,
      ease: 'power1.out',
      force3D: true,
      overwrite: true,
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
      clearProps: 'transform'
    });
  }
} 