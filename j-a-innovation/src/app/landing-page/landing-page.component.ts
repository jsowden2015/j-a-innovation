import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="landing-container">
      <h1 class="title">J&A</h1>
      <div class="grid-container">
        <div *ngFor="let game of games" 
             class="game-card" 
             [ngClass]="game.class"
             [routerLink]="game.route">
          <div class="game-overlay"></div>
          <span class="game-title">{{ game.title }}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      background-color: #000;
      background-image: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)),
        url('/assets/background.jpg');
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
      background-attachment: fixed;
    }

    .landing-container {
      min-height: 100vh;
      padding: 2rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      backdrop-filter: blur(5px);
    }

    .title {
      color: #fff;
      font-size: 3.5rem;
      margin-bottom: 3rem;
      text-align: center;
      font-family: 'Cinzel', serif;
      font-weight: 700;
      letter-spacing: 8px;
      text-transform: uppercase;
      text-shadow: 0 0 20px rgba(255, 255, 255, 0.5),
                   2px 2px 4px rgba(0, 0, 0, 0.8);
    }

    .grid-container {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 2rem;
      max-width: 1400px;
      width: 100%;
      padding: 1rem;
    }

    .game-card {
      aspect-ratio: 16/9;
      display: flex;
      align-items: flex-end;
      justify-content: flex-start;
      cursor: pointer;
      transition: all 0.3s ease-in-out;
      border-radius: 12px;
      padding: 1rem;
      position: relative;
      overflow: hidden;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
      border: 1px solid rgba(255, 255, 255, 0.1);
      background-color: #1a1a1a;
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;

      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);

        .game-overlay {
          opacity: 0.3;
        }

        .game-title {
          transform: translateY(-5px);
          text-shadow: 0 0 20px rgba(255, 255, 255, 0.8);
        }
      }

      &.blackops4 {
        background-image: url('/assets/blackops4.png');
      }

      &.warframe {
        background-image: url('/assets/warframewallpaper.png');
      }

      &.helldivers {
        background-image: url('/assets/helldivers.png');
      }
    }

    .game-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(
        to bottom,
        rgba(0, 0, 0, 0.2),
        rgba(0, 0, 0, 0.7)
      );
      opacity: 0.5;
      transition: opacity 0.3s ease;
    }

    .game-title {
      color: #fff;
      font-size: 2rem;
      font-weight: 700;
      text-align: left;
      font-family: 'Cinzel', serif;
      text-transform: uppercase;
      letter-spacing: 3px;
      position: relative;
      z-index: 1;
      transition: all 0.3s ease;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);
      margin-bottom: 0.5rem;
      padding: 0 1rem;
    }

    @media (max-width: 768px) {
      .grid-container {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }

      .title {
        font-size: 2.5rem;
        margin-bottom: 2rem;
      }

      .game-title {
        font-size: 1.5rem;
      }
    }
  `]
})
export class LandingPageComponent {
  games = [
    { title: 'Black Ops 4', route: '/zombies', class: 'blackops4' },
    { title: 'WARFRAME', route: '', class: 'warframe' },
    { title: 'Black Ops 3', route: '', class: '' },
    { title: 'Helldivers 2', route: '', class: 'helldivers' }
  ];
} 