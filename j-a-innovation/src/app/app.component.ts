import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatGridListModule } from '@angular/material/grid-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    MatToolbarModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatGridListModule
  ],
  template: `
    <mat-toolbar color="primary" class="navbar">
      <span>COD Zombies Wiki</span>
      <span class="spacer"></span>
      <button mat-button>Maps</button>
      <button mat-button>Characters</button>
      <button mat-button>Weapons</button>
      <button mat-button>Easter Eggs</button>
      <button mat-button>Community</button>
    </mat-toolbar>

    <div class="hero-section">
      <div class="hero-content">
        <h1>Welcome to COD Zombies Wiki</h1>
        <p>Your ultimate guide to Call of Duty Zombies - Maps, Easter Eggs, Strategies, and More!</p>
        <button mat-raised-button color="accent">Get Started</button>
      </div>
    </div>

    <div class="content-container">
      <!-- Quick Links Section -->
      <section class="quick-links">
        <h2>Quick Navigation</h2>
        <mat-grid-list cols="4" rowHeight="100px" gutterSize="16">
          <mat-grid-tile>
            <mat-card>
              <mat-card-content>
                <mat-icon>map</mat-icon>
                <h3>Maps</h3>
              </mat-card-content>
            </mat-card>
          </mat-grid-tile>
          <mat-grid-tile>
            <mat-card>
              <mat-card-content>
                <mat-icon>person</mat-icon>
                <h3>Characters</h3>
              </mat-card-content>
            </mat-card>
          </mat-grid-tile>
          <mat-grid-tile>
            <mat-card>
              <mat-card-content>
                <mat-icon>military_tech</mat-icon>
                <h3>Weapons</h3>
              </mat-card-content>
            </mat-card>
          </mat-grid-tile>
          <mat-grid-tile>
            <mat-card>
              <mat-card-content>
                <mat-icon>emoji_events</mat-icon>
                <h3>Easter Eggs</h3>
              </mat-card-content>
            </mat-card>
          </mat-grid-tile>
        </mat-grid-list>
      </section>

      <!-- Latest Updates Section -->
      <section class="latest-updates">
        <h2>Latest Updates</h2>
        <div class="updates-grid">
          <mat-card>
            <mat-card-header>
              <mat-card-title>New Map Released!</mat-card-title>
              <mat-card-subtitle>Latest DLC brings new challenges</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <p>Explore the newest addition to the Zombies universe...</p>
            </mat-card-content>
            <mat-card-actions>
              <button mat-button color="primary">Read More</button>
            </mat-card-actions>
          </mat-card>

          <mat-card>
            <mat-card-header>
              <mat-card-title>Easter Egg Guide</mat-card-title>
              <mat-card-subtitle>Complete walkthrough available</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <p>Step-by-step guide for the latest Easter Egg...</p>
            </mat-card-content>
            <mat-card-actions>
              <button mat-button color="primary">View Guide</button>
            </mat-card-actions>
          </mat-card>
        </div>
      </section>

      <!-- Featured Content -->
      <section class="featured-content">
        <h2>Featured Content</h2>
        <div class="featured-grid">
          <mat-card class="featured-card">
            <mat-card-header>
              <mat-card-title>Popular Maps</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <ul>
                <li>Der Riese</li>
                <li>Kino der Toten</li>
                <li>Origins</li>
                <li>Der Eisendrache</li>
              </ul>
            </mat-card-content>
          </mat-card>

          <mat-card class="featured-card">
            <mat-card-header>
              <mat-card-title>Famous Characters</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <ul>
                <li>Tank Dempsey</li>
                <li>Nikolai Belinski</li>
                <li>Takeo Masaki</li>
                <li>Edward Richtofen</li>
              </ul>
            </mat-card-content>
          </mat-card>
        </div>
      </section>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
    }

    .navbar {
      position: fixed;
      top: 0;
      width: 100%;
      z-index: 1000;
    }

    .spacer {
      flex: 1 1 auto;
    }

    .hero-section {
      height: 600px;
      background-image: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)),
        url('/assets/zombies-hero.png');
      background-size: cover;
      background-position: center;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      color: white;
      margin-top: 64px;
    }

    .hero-content {
      max-width: 800px;
      padding: 20px;
    }

    .hero-content h1 {
      font-size: 3em;
      margin-bottom: 20px;
    }

    .hero-content p {
      font-size: 1.2em;
      margin-bottom: 30px;
    }

    .content-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 40px 20px;
    }

    section {
      margin-bottom: 60px;
    }

    h2 {
      font-size: 2em;
      margin-bottom: 30px;
      color: #333;
    }

    .quick-links mat-card {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: transform 0.2s;
    }

    .quick-links mat-card:hover {
      transform: translateY(-5px);
    }

    .quick-links mat-card-content {
      text-align: center;
    }

    .updates-grid, .featured-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
    }

    mat-card {
      margin-bottom: 20px;
    }

    .featured-card ul {
      list-style: none;
      padding: 0;
    }

    .featured-card li {
      padding: 10px 0;
      border-bottom: 1px solid #eee;
    }

    .featured-card li:last-child {
      border-bottom: none;
    }
  `]
})
export class AppComponent {
  title = 'COD Zombies Wiki';
}
