import {
  Component,
  ElementRef,
  ViewChild,
  QueryList,
  ViewChildren,
  afterNextRender,
  DestroyRef,
  inject
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import gsap from 'gsap';
import { BaroKiTeerWidgetComponent } from '../warframe/baro-ki-teer-widget.component';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [CommonModule, RouterModule, BaroKiTeerWidgetComponent],
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.scss']
})
export class LandingPageComponent {
  @ViewChild('title') title!: ElementRef;
  @ViewChild('subtitle') subtitle!: ElementRef;
  @ViewChildren('gameCard') gameCards!: QueryList<ElementRef>;

  private readonly destroyRef = inject(DestroyRef);
  private introTimeline: gsap.core.Timeline | null = null;
  private introLocked = false;

  games = [
    {
      title: 'Black Ops 4',
      route: '/zombies',
      class: 'blackops4',
      description: 'Dive into the ultimate zombie survival experience with intense multiplayer action'
    },
    {
      title: 'WARFRAME',
      route: '/warframe',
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

  constructor() {
    // @ViewChildren for @for() may be empty during ngAfterViewInit; afterNextRender runs
    // after the view (including embedded views) is stable so all game cards exist.
    afterNextRender(() => {
      this.runIntroWhenCardsReady();
      this.gameCards.changes
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(() => this.runIntroWhenCardsReady());
    });
  }

  /**
   * Runs intro only when the QueryList has cards, kills any in-flight timeline to avoid
   * overlapping animations leaving some cards at opacity 0.
   */
  private runIntroWhenCardsReady() {
    if (this.introLocked) {
      return;
    }

    const cardEls = this.gameCards.map((card) => card.nativeElement);
    if (
      cardEls.length !== this.games.length ||
      !this.title?.nativeElement ||
      !this.subtitle?.nativeElement
    ) {
      return;
    }

    this.introLocked = true;

    this.introTimeline?.kill();
    this.introTimeline = null;

    gsap.set([this.title.nativeElement, this.subtitle.nativeElement], {
      opacity: 0,
      y: 30,
      force3D: true
    });

    gsap.set(cardEls, {
      opacity: 0,
      y: 50,
      scale: 0.95,
      force3D: true
    });

    const tl = gsap.timeline({
      defaults: {
        ease: 'power2.out',
        force3D: true
      },
      onComplete: () => {
        gsap.set(cardEls, { opacity: 1, y: 0, scale: 1 });
      }
    });

    this.introTimeline = tl;

    tl.to(this.title.nativeElement, {
      opacity: 1,
      y: 0,
      duration: 1,
      clearProps: 'transform'
    })
      .to(
        this.subtitle.nativeElement,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          clearProps: 'transform'
        },
        '-=0.6'
      )
      .to(
        cardEls,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: {
            amount: 0.6,
            from: 'random'
          },
          clearProps: 'transform'
        },
        '-=0.4'
      );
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